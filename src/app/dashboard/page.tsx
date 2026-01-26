"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Trophy, 
  Clock, 
  CheckCircle2, 
  Lock,
  ArrowRight,
  Target,
  Brain,
  TrendingUp,
  Award
} from "lucide-react";
import { courseData, getTotalSubLessons } from "@/lib/course-data";

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [userLevel, setUserLevel] = useState<string>("");
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    // Verificar autenticação
    const user = localStorage.getItem("pmp_user");
    if (!user) {
      router.push("/auth");
      return;
    }

    const userData = JSON.parse(user);
    setUserName(userData.nome);

    // Carregar diagnóstico
    const diagnostico = localStorage.getItem("pmp_diagnostico");
    if (diagnostico) {
      const diagnosticoData = JSON.parse(diagnostico);
      setUserLevel(diagnosticoData.nivel);
    }

    // Carregar progresso
    const progress = localStorage.getItem("pmp_progress");
    if (progress) {
      setCompletedLessons(JSON.parse(progress));
    }
  }, [router]);

  const totalSubLessons = getTotalSubLessons();
  const progressPercentage = (completedLessons.length / totalSubLessons) * 100;

  const isLessonCompleted = (subLessonId: string) => {
    return completedLessons.includes(subLessonId);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante":
        return "from-orange-500 to-red-500";
      case "Intermediário":
        return "from-yellow-500 to-orange-500";
      case "Avançado":
        return "from-green-500 to-emerald-500";
      default:
        return "from-blue-500 to-purple-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                Olá, {userName}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Continue sua jornada rumo à certificação PMP
              </p>
            </div>
            <Button
              onClick={() => router.push("/")}
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Voltar ao Início
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Lições Totais</p>
                  <p className="text-2xl font-bold text-gray-900">{courseData.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Concluídas</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {completedLessons.length}/{totalSubLessons}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Progresso</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round(progressPercentage)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getLevelColor(userLevel)} flex items-center justify-center`}>
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Seu Nível</p>
                  <p className="text-lg font-bold text-gray-900">
                    {userLevel || "Avalie-se"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-gray-900">Seu Progresso Geral</h3>
              <span className="text-sm font-semibold text-blue-600">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-sm text-gray-600 mt-2">
              {completedLessons.length} de {totalSubLessons} sublições concluídas
            </p>
          </CardContent>
        </Card>

        {/* Course Content */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Target className="w-7 h-7 text-blue-600" />
            Conteúdo do Curso
          </h2>

          {courseData.map((lesson, index) => {
            const lessonCompleted = lesson.subLessons.every(sub => 
              isLessonCompleted(sub.id)
            );
            const lessonProgress = lesson.subLessons.filter(sub => 
              isLessonCompleted(sub.id)
            ).length;

            return (
              <Card key={lesson.id} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  {/* Lesson Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">{lesson.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">
                          {lesson.title}
                        </h3>
                        {lessonCompleted && (
                          <Badge className="bg-green-100 text-green-700">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Concluída
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{lesson.description}</p>
                      
                      {/* Lesson Progress */}
                      <div className="flex items-center gap-3">
                        <Progress 
                          value={(lessonProgress / lesson.subLessons.length) * 100} 
                          className="h-2 flex-1"
                        />
                        <span className="text-sm font-semibold text-gray-600">
                          {lessonProgress}/{lesson.subLessons.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SubLessons */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                    {lesson.subLessons.map((subLesson) => {
                      const completed = isLessonCompleted(subLesson.id);
                      
                      return (
                        <button
                          key={subLesson.id}
                          onClick={() => router.push(`/dashboard/lesson/${lesson.id}/${subLesson.id}`)}
                          className={`p-4 rounded-lg border-2 text-left transition-all hover:scale-105 ${
                            completed
                              ? "border-green-500 bg-green-50"
                              : "border-gray-200 hover:border-blue-500 bg-white"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <Badge variant="outline" className="text-xs">
                              {subLesson.id}
                            </Badge>
                            {completed ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                            )}
                          </div>
                          <h4 className="font-semibold text-gray-900 mb-1 text-sm">
                            {subLesson.title}
                          </h4>
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                            {subLesson.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            {subLesson.duration}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <Card className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardContent className="p-8 text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              Continue Sua Jornada!
            </h3>
            <p className="text-blue-100 mb-6">
              Você está a {totalSubLessons - completedLessons.length} sublições de completar o curso
            </p>
            <Button
              onClick={() => {
                // Encontrar primeira lição não concluída
                for (const lesson of courseData) {
                  const firstIncomplete = lesson.subLessons.find(
                    sub => !isLessonCompleted(sub.id)
                  );
                  if (firstIncomplete) {
                    router.push(`/dashboard/lesson/${lesson.id}/${firstIncomplete.id}`);
                    return;
                  }
                }
              }}
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold"
            >
              Continuar Estudando
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
