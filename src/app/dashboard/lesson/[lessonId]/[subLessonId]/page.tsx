"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  BookOpen,
  Home,
  Trophy
} from "lucide-react";
import { getLessonById, getSubLessonById, courseData } from "@/lib/course-data";

export default function LessonPage() {
  const router = useRouter();
  const params = useParams();
  const lessonId = parseInt(params.lessonId as string);
  const subLessonId = params.subLessonId as string;

  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const lesson = getLessonById(lessonId);
  const subLesson = getSubLessonById(lessonId, subLessonId);

  useEffect(() => {
    // Verificar autenticação
    const user = localStorage.getItem("pmp_user");
    if (!user) {
      router.push("/auth");
      return;
    }

    // Carregar progresso
    const progress = localStorage.getItem("pmp_progress");
    if (progress) {
      const completed = JSON.parse(progress);
      setCompletedLessons(completed);
      setIsCompleted(completed.includes(subLessonId));
    }
  }, [router, subLessonId]);

  if (!lesson || !subLesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-600 mb-4">Lição não encontrada</p>
            <Button onClick={() => router.push("/dashboard")}>
              Voltar ao Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentSubLessonIndex = lesson.subLessons.findIndex(
    (sub) => sub.id === subLessonId
  );
  const hasNext = currentSubLessonIndex < lesson.subLessons.length - 1;
  const hasPrevious = currentSubLessonIndex > 0;

  const nextSubLesson = hasNext
    ? lesson.subLessons[currentSubLessonIndex + 1]
    : null;
  const previousSubLesson = hasPrevious
    ? lesson.subLessons[currentSubLessonIndex - 1]
    : null;

  const markAsCompleted = () => {
    if (!completedLessons.includes(subLessonId)) {
      const updated = [...completedLessons, subLessonId];
      setCompletedLessons(updated);
      setIsCompleted(true);
      localStorage.setItem("pmp_progress", JSON.stringify(updated));
    }
  };

  const goToNext = () => {
    markAsCompleted();
    if (nextSubLesson) {
      router.push(`/dashboard/lesson/${lessonId}/${nextSubLesson.id}`);
    } else {
      // Próxima lição
      const nextLesson = courseData.find((l) => l.id === lessonId + 1);
      if (nextLesson && nextLesson.subLessons.length > 0) {
        router.push(
          `/dashboard/lesson/${nextLesson.id}/${nextLesson.subLessons[0].id}`
        );
      } else {
        router.push("/dashboard");
      }
    }
  };

  const goToPrevious = () => {
    if (previousSubLesson) {
      router.push(`/dashboard/lesson/${lessonId}/${previousSubLesson.id}`);
    }
  };

  const lessonProgress = lesson.subLessons.filter((sub) =>
    completedLessons.includes(sub.id)
  ).length;
  const progressPercentage =
    (lessonProgress / lesson.subLessons.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Button
                onClick={() => router.push("/dashboard")}
                variant="ghost"
                size="sm"
              >
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <span className="text-gray-400">/</span>
              <span className="text-sm text-gray-600">{lesson.title}</span>
            </div>
            <Badge
              variant={isCompleted ? "default" : "outline"}
              className={
                isCompleted ? "bg-green-100 text-green-700" : ""
              }
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Concluída
                </>
              ) : (
                "Em Progresso"
              )}
            </Badge>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3">
            <Progress value={progressPercentage} className="h-2 flex-1" />
            <span className="text-sm font-semibold text-gray-600">
              {lessonProgress}/{lesson.subLessons.length}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Card className="shadow-xl mb-6">
          <CardContent className="p-8">
            {/* SubLesson Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="outline" className="text-sm">
                  {subLesson.id}
                </Badge>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  {subLesson.duration}
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                {subLesson.title}
              </h1>
              <p className="text-lg text-gray-600">{subLesson.description}</p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-3xl font-bold text-gray-900 mt-8 mb-4">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold text-gray-900 mt-6 mb-3">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">
                      {children}
                    </h3>
                  ),
                  h4: ({ children }) => (
                    <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                      {children}
                    </h4>
                  ),
                  p: ({ children }) => (
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="ml-4">{children}</li>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-bold text-gray-900">
                      {children}
                    </strong>
                  ),
                  code: ({ children }) => (
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-blue-600">
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                      {children}
                    </pre>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4">
                      {children}
                    </blockquote>
                  ),
                  table: ({ children }) => (
                    <div className="overflow-x-auto mb-4">
                      <table className="min-w-full border-collapse border border-gray-300">
                        {children}
                      </table>
                    </div>
                  ),
                  thead: ({ children }) => (
                    <thead className="bg-gray-100">{children}</thead>
                  ),
                  th: ({ children }) => (
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border border-gray-300 px-4 py-2">
                      {children}
                    </td>
                  ),
                }}
              >
                {subLesson.content}
              </ReactMarkdown>
            </div>

            {/* Mark as Completed */}
            {!isCompleted && (
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      Concluiu esta lição?
                    </h3>
                    <p className="text-sm text-gray-600">
                      Marque como concluída para acompanhar seu progresso
                    </p>
                  </div>
                  <Button
                    onClick={markAsCompleted}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Marcar como Concluída
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center gap-4">
          <Button
            onClick={goToPrevious}
            disabled={!hasPrevious}
            variant="outline"
            className="flex-1 sm:flex-none"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>

          <Button onClick={() => router.push("/dashboard")} variant="ghost">
            <BookOpen className="w-4 h-4 mr-2" />
            Ver Todas as Lições
          </Button>

          <Button
            onClick={goToNext}
            className="flex-1 sm:flex-none bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {hasNext ? "Próxima" : "Próxima Lição"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Completion Message */}
        {isCompleted && (
          <Card className="mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
            <CardContent className="p-6 text-center">
              <Trophy className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">
                Parabéns! Lição Concluída! 🎉
              </h3>
              <p className="text-green-100">
                Continue assim e você estará pronto para a certificação PMP em breve!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
