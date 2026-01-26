"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Sublesson {
  id: string;
  title: string;
  content: string;
  completed: boolean;
}

export default function Licao1Page() {
  const router = useRouter();
  const [selectedSublesson, setSelectedSublesson] = useState<string | null>(null);

  const sublessons: Sublesson[] = [
    {
      id: "1A",
      title: "Fundamentos",
      content: `
        <h2>Fundamentos do Gerenciamento de Projetos</h2>
        
        <h3>O que é um Projeto?</h3>
        <p>Um projeto é um esforço temporário empreendido para criar um produto, serviço ou resultado único. Características principais:</p>
        <ul>
          <li><strong>Temporário:</strong> Tem início e fim definidos</li>
          <li><strong>Único:</strong> Cria entregas exclusivas</li>
          <li><strong>Progressivo:</strong> Desenvolvido em etapas incrementais</li>
        </ul>

        <h3>Gerenciamento de Projetos</h3>
        <p>É a aplicação de conhecimentos, habilidades, ferramentas e técnicas às atividades do projeto para atender aos seus requisitos.</p>

        <h3>Áreas de Conhecimento (PMBOK 6ª Edição)</h3>
        <ol>
          <li>Integração</li>
          <li>Escopo</li>
          <li>Cronograma</li>
          <li>Custos</li>
          <li>Qualidade</li>
          <li>Recursos</li>
          <li>Comunicações</li>
          <li>Riscos</li>
          <li>Aquisições</li>
          <li>Partes Interessadas</li>
        </ol>

        <h3>Domínios de Desempenho (PMBOK 7ª Edição)</h3>
        <ul>
          <li>Partes Interessadas</li>
          <li>Equipe</li>
          <li>Abordagem de Desenvolvimento e Ciclo de Vida</li>
          <li>Planejamento</li>
          <li>Trabalho do Projeto</li>
          <li>Entrega</li>
          <li>Medição</li>
          <li>Incerteza</li>
        </ul>

        <div class="highlight-box">
          <h4>💡 Dica para o Exame</h4>
          <p>O exame PMP 2025 é baseado no PMBOK 7ª edição e no ECO (Exam Content Outline). Foque nos domínios de desempenho e nos princípios do gerenciamento de projetos.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "1B",
      title: "Alinhamento Estratégico",
      content: `
        <h2>Alinhamento Estratégico</h2>
        
        <h3>Importância do Alinhamento</h3>
        <p>Projetos devem estar alinhados com a estratégia organizacional para maximizar o valor entregue.</p>

        <h3>Portfólio, Programa e Projeto</h3>
        <ul>
          <li><strong>Portfólio:</strong> Conjunto de projetos, programas e operações gerenciados como grupo para alcançar objetivos estratégicos</li>
          <li><strong>Programa:</strong> Grupo de projetos relacionados gerenciados de forma coordenada</li>
          <li><strong>Projeto:</strong> Esforço temporário para criar resultado único</li>
        </ul>

        <h3>Business Case</h3>
        <p>Documento que justifica o investimento no projeto, incluindo:</p>
        <ul>
          <li>Análise de necessidade de negócio</li>
          <li>Análise de situação</li>
          <li>Recomendação</li>
          <li>Avaliação</li>
        </ul>

        <h3>Escritório de Gerenciamento de Projetos (PMO)</h3>
        <p>Estrutura organizacional que padroniza processos de governança relacionados a projetos.</p>
        
        <h4>Tipos de PMO:</h4>
        <ul>
          <li><strong>Suporte:</strong> Fornece templates, melhores práticas e treinamento</li>
          <li><strong>Controle:</strong> Exige conformidade através de frameworks</li>
          <li><strong>Diretivo:</strong> Assume controle direto dos projetos</li>
        </ul>

        <div class="highlight-box">
          <h4>🎯 Para o Exame</h4>
          <p>Entenda como projetos se conectam à estratégia organizacional e o papel do PMO em diferentes contextos.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "1C",
      title: "Benefícios e Valor do Projeto",
      content: `
        <h2>Benefícios e Valor do Projeto</h2>
        
        <h3>Criação de Valor</h3>
        <p>Valor é o benefício quantificável que um projeto entrega. Pode ser:</p>
        <ul>
          <li>Tangível (receita, redução de custos)</li>
          <li>Intangível (reputação, satisfação do cliente)</li>
        </ul>

        <h3>Gerenciamento de Benefícios</h3>
        <p>Processo de definir, criar, maximizar e sustentar os benefícios proporcionados por projetos.</p>

        <h4>Ciclo de Vida dos Benefícios:</h4>
        <ol>
          <li><strong>Identificação:</strong> Definir benefícios esperados</li>
          <li><strong>Análise:</strong> Avaliar viabilidade e valor</li>
          <li><strong>Planejamento:</strong> Como realizar os benefícios</li>
          <li><strong>Realização:</strong> Entregar os benefícios</li>
          <li><strong>Sustentação:</strong> Manter benefícios ao longo do tempo</li>
        </ol>

        <h3>Medição de Valor</h3>
        <ul>
          <li><strong>ROI (Return on Investment):</strong> Retorno sobre investimento</li>
          <li><strong>NPV (Net Present Value):</strong> Valor presente líquido</li>
          <li><strong>IRR (Internal Rate of Return):</strong> Taxa interna de retorno</li>
          <li><strong>Payback Period:</strong> Período de retorno</li>
        </ul>

        <div class="highlight-box">
          <h4>📊 Exemplo Prático</h4>
          <p>Projeto de automação: Investimento de R$ 500.000, economia anual de R$ 200.000. Payback = 2,5 anos.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "1D",
      title: "Cultura Organizacional e Gerenciamento de Mudanças",
      content: `
        <h2>Cultura Organizacional e Gerenciamento de Mudanças</h2>
        
        <h3>Cultura Organizacional</h3>
        <p>Conjunto de valores, crenças, comportamentos e normas que caracterizam uma organização.</p>

        <h4>Tipos de Estrutura Organizacional:</h4>
        <ul>
          <li><strong>Funcional:</strong> Hierarquia tradicional, gerente de projetos tem pouca autoridade</li>
          <li><strong>Projetizada:</strong> Organizada por projetos, gerente tem alta autoridade</li>
          <li><strong>Matricial Fraca:</strong> Similar à funcional</li>
          <li><strong>Matricial Balanceada:</strong> Autoridade compartilhada</li>
          <li><strong>Matricial Forte:</strong> Similar à projetizada</li>
        </ul>

        <h3>Gerenciamento de Mudanças</h3>
        <p>Abordagem estruturada para transição de indivíduos, equipes e organizações de um estado atual para um estado futuro desejado.</p>

        <h4>Modelo ADKAR:</h4>
        <ol>
          <li><strong>Awareness (Consciência):</strong> Da necessidade de mudança</li>
          <li><strong>Desire (Desejo):</strong> De participar e apoiar a mudança</li>
          <li><strong>Knowledge (Conhecimento):</strong> De como mudar</li>
          <li><strong>Ability (Habilidade):</strong> Para implementar mudança</li>
          <li><strong>Reinforcement (Reforço):</strong> Para sustentar a mudança</li>
        </ol>

        <h3>Resistência à Mudança</h3>
        <p>Estratégias para lidar:</p>
        <ul>
          <li>Comunicação clara e frequente</li>
          <li>Envolvimento das partes interessadas</li>
          <li>Treinamento e suporte</li>
          <li>Reconhecimento e celebração de vitórias</li>
        </ul>

        <div class="highlight-box">
          <h4>⚠️ Atenção no Exame</h4>
          <p>Questões sobre cultura organizacional e mudança são comuns. Entenda como adaptar sua abordagem a diferentes contextos.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "1E",
      title: "Governança do Projeto",
      content: `
        <h2>Governança do Projeto</h2>
        
        <h3>O que é Governança?</h3>
        <p>Framework de estruturas, processos e práticas que guiam as atividades do projeto para alcançar objetivos organizacionais.</p>

        <h3>Elementos da Governança</h3>
        <ul>
          <li><strong>Estrutura:</strong> Papéis, responsabilidades e autoridades</li>
          <li><strong>Processos:</strong> Como decisões são tomadas</li>
          <li><strong>Políticas:</strong> Regras e diretrizes</li>
          <li><strong>Métricas:</strong> Como o sucesso é medido</li>
        </ul>

        <h3>Comitê de Direção (Steering Committee)</h3>
        <p>Grupo de partes interessadas seniores que fornecem orientação e tomam decisões importantes.</p>

        <h4>Responsabilidades:</h4>
        <ul>
          <li>Aprovar mudanças significativas</li>
          <li>Resolver conflitos de alto nível</li>
          <li>Garantir alinhamento estratégico</li>
          <li>Fornecer recursos necessários</li>
        </ul>

        <h3>Frameworks de Governança</h3>
        <ul>
          <li><strong>COBIT:</strong> Para TI</li>
          <li><strong>PRINCE2:</strong> Metodologia com forte governança</li>
          <li><strong>ISO 21500:</strong> Padrão internacional para gerenciamento de projetos</li>
        </ul>

        <h3>Gates de Fase</h3>
        <p>Pontos de revisão onde o projeto é avaliado antes de prosseguir para a próxima fase.</p>

        <div class="highlight-box">
          <h4>🔑 Conceito-Chave</h4>
          <p>Governança eficaz equilibra controle com flexibilidade, garantindo que projetos entreguem valor enquanto seguem políticas organizacionais.</p>
        </div>
      `,
      completed: false
    },
    {
      id: "1F",
      title: "Conformidade do Projeto",
      content: `
        <h2>Conformidade do Projeto</h2>
        
        <h3>O que é Conformidade?</h3>
        <p>Aderência a leis, regulamentos, políticas, padrões e requisitos éticos aplicáveis ao projeto.</p>

        <h3>Áreas de Conformidade</h3>
        <ul>
          <li><strong>Legal:</strong> Leis e regulamentos governamentais</li>
          <li><strong>Regulatória:</strong> Normas de órgãos reguladores</li>
          <li><strong>Organizacional:</strong> Políticas internas</li>
          <li><strong>Contratual:</strong> Termos de contratos</li>
          <li><strong>Ética:</strong> Código de conduta profissional</li>
        </ul>

        <h3>Código de Ética do PMI</h3>
        <p>Baseado em quatro valores fundamentais:</p>
        <ol>
          <li><strong>Responsabilidade:</strong> Assumir responsabilidade por decisões e ações</li>
          <li><strong>Respeito:</strong> Tratar pessoas com dignidade</li>
          <li><strong>Justiça:</strong> Tomar decisões imparciais</li>
          <li><strong>Honestidade:</strong> Compreender a verdade e agir de forma verdadeira</li>
        </ol>

        <h3>Gerenciamento de Conformidade</h3>
        <h4>Práticas Recomendadas:</h4>
        <ul>
          <li>Identificar requisitos de conformidade no início</li>
          <li>Documentar políticas e procedimentos</li>
          <li>Treinar equipe em requisitos</li>
          <li>Realizar auditorias regulares</li>
          <li>Manter registros adequados</li>
          <li>Implementar controles preventivos</li>
        </ul>

        <h3>Consequências da Não Conformidade</h3>
        <ul>
          <li>Multas e penalidades</li>
          <li>Danos à reputação</li>
          <li>Perda de licenças</li>
          <li>Ações legais</li>
          <li>Cancelamento do projeto</li>
        </ul>

        <div class="highlight-box">
          <h4>⚖️ Ética no Exame</h4>
          <p>Questões sobre ética e conformidade aparecem em todo o exame. Sempre escolha a opção mais ética, transparente e que siga políticas estabelecidas.</p>
        </div>

        <div class="highlight-box success">
          <h4>✅ Parabéns!</h4>
          <p>Você completou a Lição 1! Continue para a Lição 2 para aprender sobre o Início do Projeto.</p>
        </div>
      `,
      completed: false
    }
  ];

  const selectedContent = sublessons.find(s => s.id === selectedSublesson);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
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
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Lição 1</h1>
                <p className="text-sm text-gray-600">Fundamentos do Gerenciamento de Projetos</p>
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
                          ? 'bg-blue-600 text-white'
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
                          router.push("/dashboard/licao-2");
                        }
                      }}
                      className="bg-gradient-to-r from-blue-600 to-purple-600"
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
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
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
