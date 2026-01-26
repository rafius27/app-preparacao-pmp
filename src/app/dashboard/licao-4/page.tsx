"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Licao4Page() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button onClick={() => router.push("/dashboard")} variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Lição 4</h1>
                <p className="text-sm text-gray-600">Liderar a Equipe do Projeto</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card className="shadow-lg">
          <CardContent className="p-12 text-center">
            <Users className="w-24 h-24 text-orange-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Lição 4: Liderar a Equipe do Projeto</h2>
            <p className="text-lg text-gray-600 mb-8">Conteúdo em desenvolvimento</p>
            <div className="text-left max-w-2xl mx-auto bg-orange-50 p-6 rounded-xl">
              <h3 className="font-bold text-gray-900 mb-3">Tópicos desta lição:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• 4A - Desenvolvimento de seu estilo de liderança</li>
                <li>• 4B - Criação de um ambiente colaborativo</li>
                <li>• 4C - Capacitação da equipe</li>
                <li>• 4D - Apoio ao desempenho dos membros</li>
                <li>• 4E - Comunicação e colaboração</li>
                <li>• 4F - Treinamento de membros</li>
                <li>• 4G - Gerenciamento de conflitos</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
