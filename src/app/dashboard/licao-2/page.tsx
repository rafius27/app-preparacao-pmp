"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Target, CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Sublesson {
  id: string;
  title: string;
  content: string;
  completed: boolean;
}

export default function Licao2Page() {
  const router = useRouter();
  const [selectedSublesson, setSelectedSublesson] = useState<string | null>(null);

  const sublessons: Sublesson[] = [
    {
      id: "2A",
      title: "Identificar e Engajar as Partes Interessadas",
      content: `
        <h2>Identificar e Engajar as Partes Interessadas</h2>
        
        <h3>Quem São as Partes Interessadas?</h3>
        <p>Indivíduos, grupos ou organizações que podem afetar, ser afetados ou se perceberem afetados por uma decisão, atividade ou resultado do projeto.</p>

        <h3>Identificação de Partes Interessadas</h3>
        <ul>
          <li><strong>Sponsor:</strong> Fornece recursos e apoio</li>
          <li><strong>Cliente/Usuário:</strong> Receberá o produto</li>
          <li><strong>Equipe do Projeto:</strong> Executa o trabalho</li>
          <li><strong>Gerente Funcional:</strong> Fornece recursos</li>
          <li><strong>PMO:</strong> Fornece suporte e governança</li>
        </ul>

        <h3>Análise de Partes Interessadas</h3>
        <h4>Matriz Poder/Interesse:</h4>
        <ul>
          <li><strong>Alto Poder, Alto Interesse:</strong> Gerenciar de perto</li>
          <li><strong>Alto Poder, Baixo Interesse:</strong> Manter satisfeito</li>
          <li><strong>Baixo Poder, Alto Interesse:</strong> Manter informado</li>
          <li><strong>Baixo Poder, Baixo Interesse:</strong> Monitorar</li>
        </ul>

        <h3>Registro de Partes Interessadas</h3>
        <p>Documento que contém:</p>
        <ul>
          <li>Informações de identificação</li>
          <li>Informações de avaliação</li>
          <li>Classificação das partes interessadas</li>
        </ul>

        <div class="highlight-box">
          <h4>💡 Dica para o Exame</h4>
          <p>Identificar partes interessadas é um processo contínuo ao longo do projeto. Novas partes interessadas podem surgir a qualquer momento.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "2B",
      title: "Formação da Equipe",
      content: `
        <h2>Formação da Equipe</h2>
        
        <h3>Estrutura da Equipe</h3>
        <p>Tipos de equipes:</p>
        <ul>
          <li><strong>Dedicada:</strong> Trabalha 100% no projeto</li>
          <li><strong>Parcial:</strong> Divide tempo entre projeto e operações</li>
          <li><strong>Parceria:</strong> Equipes de diferentes organizações</li>
          <li><strong>Virtual:</strong> Trabalha remotamente</li>
        </ul>

        <h3>Aquisição de Recursos</h3>
        <h4>Fatores a Considerar:</h4>
        <ul>
          <li>Disponibilidade</li>
          <li>Custo</li>
          <li>Experiência</li>
          <li>Habilidades</li>
          <li>Conhecimento</li>
          <li>Localização</li>
        </ul>

        <h3>Estágios de Desenvolvimento da Equipe (Tuckman)</h3>
        <ol>
          <li><strong>Forming (Formação):</strong> Conhecimento inicial, dependência do líder</li>
          <li><strong>Storming (Turbulência):</strong> Conflitos emergem, resistência</li>
          <li><strong>Norming (Normalização):</strong> Cooperação, regras estabelecidas</li>
          <li><strong>Performing (Desempenho):</strong> Alta produtividade, autonomia</li>
          <li><strong>Adjourning (Encerramento):</strong> Conclusão do projeto</li>
        </ol>

        <div class="highlight-box">
          <h4>🎯 Para o Exame</h4>
          <p>Entenda os estágios de Tuckman e como o gerente de projetos deve agir em cada fase.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "2C",
      title: "Criar um Entendimento Comum",
      content: `
        <h2>Criar um Entendimento Comum</h2>
        
        <h3>Termo de Abertura do Projeto (Project Charter)</h3>
        <p>Documento que autoriza formalmente o projeto e fornece ao gerente de projetos a autoridade para aplicar recursos organizacionais.</p>

        <h4>Conteúdo do Project Charter:</h4>
        <ul>
          <li>Propósito ou justificativa do projeto</li>
          <li>Objetivos mensuráveis e critérios de sucesso</li>
          <li>Requisitos de alto nível</li>
          <li>Descrição de alto nível do projeto</li>
          <li>Riscos de alto nível</li>
          <li>Resumo do cronograma de marcos</li>
          <li>Resumo do orçamento</li>
          <li>Lista de partes interessadas</li>
          <li>Gerente de projetos designado</li>
          <li>Nome e autoridade do sponsor</li>
        </ul>

        <h3>Reunião de Kickoff</h3>
        <p>Primeira reunião com a equipe e partes interessadas principais.</p>

        <h4>Objetivos:</h4>
        <ul>
          <li>Apresentar o projeto</li>
          <li>Alinhar expectativas</li>
          <li>Estabelecer regras básicas</li>
          <li>Criar comprometimento</li>
        </ul>

        <div class="highlight-box">
          <h4>📋 Importante</h4>
          <p>O Project Charter é criado ANTES do planejamento detalhado. Ele autoriza o projeto e o gerente de projetos.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "2D",
      title: "Decidir a Abordagem/Metodologia do Projeto",
      content: `
        <h2>Decidir a Abordagem/Metodologia do Projeto</h2>
        
        <h3>Abordagens de Desenvolvimento</h3>
        
        <h4>1. Preditiva (Cascata/Waterfall)</h4>
        <ul>
          <li>Escopo definido no início</li>
          <li>Planejamento detalhado upfront</li>
          <li>Mudanças controladas</li>
          <li>Ideal para requisitos estáveis</li>
        </ul>

        <h4>2. Iterativa e Incremental</h4>
        <ul>
          <li>Entregas em ciclos</li>
          <li>Feedback contínuo</li>
          <li>Refinamento progressivo</li>
        </ul>

        <h4>3. Ágil (Agile)</h4>
        <ul>
          <li>Sprints curtos (1-4 semanas)</li>
          <li>Entregas frequentes</li>
          <li>Adaptação a mudanças</li>
          <li>Colaboração intensa</li>
        </ul>

        <h4>4. Híbrida</h4>
        <ul>
          <li>Combina elementos de diferentes abordagens</li>
          <li>Adapta-se ao contexto</li>
        </ul>

        <h3>Fatores para Escolha da Abordagem</h3>
        <ul>
          <li><strong>Requisitos:</strong> Estáveis ou voláteis?</li>
          <li><strong>Stakeholders:</strong> Disponibilidade para feedback?</li>
          <li><strong>Riscos:</strong> Nível de incerteza?</li>
          <li><strong>Complexidade:</strong> Técnica e organizacional</li>
          <li><strong>Tamanho:</strong> Do projeto e da equipe</li>
          <li><strong>Cultura:</strong> Organizacional</li>
        </ul>

        <div class="highlight-box">
          <h4>⚡ Tendência no Exame PMP 2025</h4>
          <p>50% das questões são sobre abordagens ágeis/híbridas. Entenda quando usar cada abordagem.</p>
        </div>

        <div class="highlight-box success">
          <h4>✅ Parabéns!</h4>
          <p>Você completou a Lição 2! Continue para a Lição 3 para aprender sobre Planejamento do Projeto.</p>
        </div>
      `,
      completed: false
    }
  ];

  const selectedContent = sublessons.find(s => s.id === selectedSublesson);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => router.push("/dashboard")}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Lição 2</h1>
                <p className="text-sm text-gray-600">Início do Projeto</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Conteúdo da Lição</h3>
                <div className="space-y-2">
                  {sublessons.map((sublesson) => (
                    <button
                      key={sublesson.id}
                      onClick={() => setSelectedSublesson(sublesson.id)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedSublesson === sublesson.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={selectedSublesson === sublesson.id ? 'border-white text-white' : ''}>
                            {sublesson.id}
                          </Badge>
                          <span className="text-sm font-semibold">{sublesson.title}</span>
                        </div>
                        {sublesson.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <ChevronRight className="w-5 h-5" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-2">
            {selectedContent ? (
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: selectedContent.content }}
                  />
                  
                  <div className="mt-8 pt-6 border-t flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => {
                        const currentIndex = sublessons.findIndex(s => s.id === selectedSublesson);
                        if (currentIndex > 0) {
                          setSelectedSublesson(sublessons[currentIndex - 1].id);
                        }
                      }}
                      disabled={sublessons.findIndex(s => s.id === selectedSublesson) === 0}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Anterior
                    </Button>
                    
                    <Button
                      onClick={() => {
                        const currentIndex = sublessons.findIndex(s => s.id === selectedSublesson);
                        if (currentIndex < sublessons.length - 1) {
                          setSelectedSublesson(sublessons[currentIndex + 1].id);
                        } else {
                          router.push("/dashboard/licao-3");
                        }
                      }}
                      className="bg-gradient-to-r from-purple-600 to-pink-600"
                    >
                      {sublessons.findIndex(s => s.id === selectedSublesson) === sublessons.length - 1 ? (
                        <>Próxima Lição</>
                      ) : (
                        <>Próximo</>
                      )}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-lg">
                <CardContent className="p-12 text-center">
                  <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Selecione uma Sublição
                  </h3>
                  <p className="text-gray-600">
                    Escolha um tópico no menu lateral para começar a estudar
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .prose h2 {
          font-size: 1.875rem;
          font-weight: 700;
          color: #1f2937;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .prose h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #374151;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .prose h4 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #4b5563;
          margin-top: 1rem;
          margin-bottom: 0.5rem;
        }
        .prose p {
          color: #4b5563;
          line-height: 1.75;
          margin-bottom: 1rem;
        }
        .prose ul, .prose ol {
          color: #4b5563;
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose li {
          margin-bottom: 0.5rem;
        }
        .prose strong {
          color: #1f2937;
          font-weight: 600;
        }
        .highlight-box {
          background: linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%);
          border-left: 4px solid #3b82f6;
          padding: 1.5rem;
          border-radius: 0.5rem;
          margin: 1.5rem 0;
        }
        .highlight-box.success {
          background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
          border-left-color: #10b981;
        }
        .highlight-box h4 {
          margin-top: 0;
          color: #1e40af;
        }
        .highlight-box.success h4 {
          color: #047857;
        }
      `}</style>
    </div>
  );
}
