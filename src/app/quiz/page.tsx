"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertCircle, Trophy, Clock, Target, ArrowRight, ChevronRight, ChevronLeft, Brain, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface QuizData {
  nomeCompleto: string;
  idade: string;
  formacaoAcademica: string;
  posGraduacao: string;
  areaAtuacao: string;
  anosExperiencia: string;
  metodologiasAgeis: string;
  estudouPMPAntes: string;
  certificacaoDesejada: string;
  prazoProva: string;
  tempoEstudoDiario: string;
  maiorDificuldade: string;
  objetivoPrincipal: string;
}

interface DiagnosticoResult {
  nivel: 'Iniciante' | 'Intermediário' | 'Avançado';
  pontoFortes: string[];
  pontosFracos: string[];
  recomendacao: string;
  tempoEstimado: string;
}

export default function QuizPage() {
  const router = useRouter();
  const [quizStep, setQuizStep] = useState(1);
  const [showDiagnostico, setShowDiagnostico] = useState(false);
  const [diagnosticoResult, setDiagnosticoResult] = useState<DiagnosticoResult | null>(null);
  const [userName, setUserName] = useState("");
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  
  const [quizData, setQuizData] = useState<QuizData>({
    nomeCompleto: "",
    idade: "",
    formacaoAcademica: "",
    posGraduacao: "",
    areaAtuacao: "",
    anosExperiencia: "",
    metodologiasAgeis: "",
    estudouPMPAntes: "",
    certificacaoDesejada: "",
    prazoProva: "",
    tempoEstudoDiario: "",
    maiorDificuldade: "",
    objetivoPrincipal: ""
  });

  const totalSteps = 3;

  // Timer countdown em tempo real
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reinicia o timer quando chegar a zero
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num: number) => String(num).padStart(2, '0');

  useEffect(() => {
    // Carregar dados do usuário se existir
    const user = localStorage.getItem("pmp_user");
    if (user) {
      try {
        const userData = JSON.parse(user);
        setUserName(userData.nome);
        setQuizData(prev => ({ ...prev, nomeCompleto: userData.nome }));
      } catch (error) {
        console.error("Erro ao processar dados do usuário:", error);
      }
    }
  }, []);

  const updateQuizData = (field: keyof QuizData, value: string) => {
    setQuizData(prev => ({ ...prev, [field]: value }));
  };

  const calcularDiagnostico = (): DiagnosticoResult => {
    let pontos = 0;
    
    if (quizData.anosExperiencia === "Mais de 5 anos") pontos += 3;
    else if (quizData.anosExperiencia === "3-5 anos") pontos += 2;
    else if (quizData.anosExperiencia === "1-3 anos") pontos += 1;
    
    if (quizData.metodologiasAgeis === "Sim") pontos += 2;
    else if (quizData.metodologiasAgeis === "Às vezes") pontos += 1;
    
    if (quizData.estudouPMPAntes === "Sim, e reprovei") pontos += 2;
    else if (quizData.estudouPMPAntes === "Sim, mas não fiz a prova") pontos += 1;
    
    if (quizData.posGraduacao === "Sim") pontos += 2;
    else if (quizData.posGraduacao === "Em andamento") pontos += 1;
    
    let nivel: 'Iniciante' | 'Intermediário' | 'Avançado';
    let pontoFortes: string[] = [];
    let pontosFracos: string[] = [];
    let recomendacao: string;
    let tempoEstimado: string;
    
    if (pontos <= 3) {
      nivel = "Iniciante";
      pontoFortes = [
        "Motivação para começar",
        "Disposição para aprender",
        "Potencial de crescimento"
      ];
      pontosFracos = [
        "Pouca experiência prática com projetos",
        "Necessita de base teórica sólida",
        "Precisa desenvolver mindset PMI"
      ];
      recomendacao = "Recomendamos o plano 'Você PMP em 90 dias' com foco em construir uma base sólida. Você precisará dedicar 2-3 horas diárias para absorver os conceitos fundamentais e praticar com questões.";
      tempoEstimado = "75 a 90 dias";
    } else if (pontos <= 6) {
      nivel = "Intermediário";
      pontoFortes = [
        "Experiência prática com projetos",
        "Conhecimento de metodologias",
        "Base teórica em desenvolvimento"
      ];
      pontosFracos = [
        "Necessita aprofundar conhecimento PMBOK 7",
        "Precisa praticar mais questões",
        "Requer refinamento do mindset PMI"
      ];
      recomendacao = "Recomendamos o plano de 60 dias com foco em prática intensiva. Você já tem uma boa base, precisa agora de direcionamento e muitas questões para consolidar o conhecimento.";
      tempoEstimado = "45 a 60 dias";
    } else {
      nivel = "Avançado";
      pontoFortes = [
        "Sólida experiência com projetos",
        "Conhecimento de metodologias ágeis e tradicionais",
        "Já estudou para o PMP anteriormente"
      ];
      pontosFracos = [
        "Pode ter lacunas específicas",
        "Necessita ajustar estratégia de prova",
        "Precisa de simulados realistas"
      ];
      recomendacao = "Recomendamos o plano de 30 dias com foco em simulados e refinamento. Você está quase pronto, precisa apenas de prática intensiva e correção de pontos específicos.";
      tempoEstimado = "30 dias";
    }
    
    return { nivel, pontoFortes, pontosFracos, recomendacao, tempoEstimado };
  };

  const finalizarQuiz = () => {
    const resultado = calcularDiagnostico();
    setDiagnosticoResult(resultado);
    
    // Salvar diagnóstico no localStorage
    localStorage.setItem("pmp_diagnostico", JSON.stringify(resultado));
    
    setShowDiagnostico(true);
  };

  const renderQuizStep = () => {
    switch(quizStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Informações Básicas</h3>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-2 block">Nome Completo</Label>
              <Input 
                value={quizData.nomeCompleto}
                onChange={(e) => updateQuizData('nomeCompleto', e.target.value)}
                placeholder="Digite seu nome completo"
                className="w-full"
              />
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Idade</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["18-25", "26-35", "36-45", "46+"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('idade', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.idade === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Formação Acadêmica</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Ensino Médio", "Graduação em andamento", "Graduação completa", "Pós-graduação/MBA"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('formacaoAcademica', option)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      quizData.formacaoAcademica === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Possui pós-graduação, especialização ou MBA em gerenciamento de projetos?</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {["Sim", "Não", "Em andamento"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('posGraduacao', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.posGraduacao === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Área de Atuação Atual</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {["TI", "Engenharia", "Construção Civil", "Saúde", "Finanças", "Marketing", "Educação", "Consultoria", "Outro"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('areaAtuacao', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.areaAtuacao === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Experiência Profissional</h3>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Quantos anos de experiência com projetos você tem?</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Menos de 1 ano", "1-3 anos", "3-5 anos", "Mais de 5 anos"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('anosExperiencia', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.anosExperiencia === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Trabalha com metodologias ágeis?</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {["Sim", "Não", "Às vezes"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('metodologiasAgeis', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.metodologiasAgeis === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Já estudou para a certificação PMP antes?</Label>
              <div className="grid grid-cols-1 gap-3">
                {["Sim, e reprovei", "Sim, mas não fiz a prova", "Não, é minha primeira vez"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('estudouPMPAntes', option)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      quizData.estudouPMPAntes === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Seus Objetivos</h3>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Qual certificação pretende obter?</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {["PMP", "CAPM", "PgMP", "PMI-ACP", "Ainda não decidi"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('certificacaoDesejada', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.certificacaoDesejada === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Quando pretende realizar a prova?</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["30 dias", "1-3 meses", "3-6 meses", "Indefinido"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('prazoProva', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.prazoProva === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Quanto tempo por dia pode estudar?</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Menos de 1 hora", "1-2 horas", "2-4 horas", "Mais de 4 horas"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('tempoEstudoDiario', option)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      quizData.tempoEstudoDiario === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Qual sua maior dificuldade atualmente?</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Falta de tempo", "Dificuldade com fórmulas", "Entender o mindset PMI", "Organizar estudos", "Manter motivação", "Outro"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('maiorDificuldade', option)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      quizData.maiorDificuldade === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700 font-semibold mb-3 block">Qual seu principal objetivo com a certificação?</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Aumentar salário", "Mudar de carreira", "Reconhecimento profissional", "Crescimento na empresa", "Abrir próprio negócio", "Outro"].map((option) => (
                  <button
                    key={option}
                    onClick={() => updateQuizData('objetivoPrincipal', option)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      quizData.objetivoPrincipal === option
                        ? 'border-blue-600 bg-blue-50 font-semibold'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  if (showDiagnostico && diagnosticoResult) {
    const nivelColors = {
      'Iniciante': 'from-orange-500 to-red-500',
      'Intermediário': 'from-yellow-500 to-orange-500',
      'Avançado': 'from-green-500 to-emerald-500'
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Diagnóstico */}
          <Card className="shadow-2xl">
            <CardContent className="p-6 sm:p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Brain className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                  Seu Diagnóstico Personalizado
                </h2>
                <p className="text-lg text-gray-600">
                  Olá, {userName}! Aqui está sua análise personalizada.
                </p>
              </div>

              {/* Nível */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Seu Nível</h3>
                <div className={`p-6 rounded-2xl bg-gradient-to-r ${nivelColors[diagnosticoResult.nivel]} text-white`}>
                  <div className="flex items-center gap-4">
                    <Trophy className="w-12 h-12" />
                    <div>
                      <p className="text-3xl font-bold">{diagnosticoResult.nivel}</p>
                      <p className="text-white/90">
                        {diagnosticoResult.nivel === 'Iniciante' && "Você está começando sua jornada no gerenciamento de projetos"}
                        {diagnosticoResult.nivel === 'Intermediário' && "Você já tem uma base sólida e precisa de direcionamento"}
                        {diagnosticoResult.nivel === 'Avançado' && "Você está quase pronto, precisa apenas de refinamento"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {/* Pontos Fortes */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                    Pontos Fortes
                  </h3>
                  <ul className="space-y-3">
                    {diagnosticoResult.pontoFortes.map((ponto, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 font-bold">✓</span>
                        {ponto}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pontos Fracos */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                    Pontos de Atenção
                  </h3>
                  <ul className="space-y-3">
                    {diagnosticoResult.pontosFracos.map((ponto, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-700">
                        <span className="text-orange-600 font-bold">⚠</span>
                        {ponto}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recomendação */}
              <div className="bg-blue-50 p-6 rounded-xl mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="w-6 h-6 text-blue-600" />
                  Recomendação
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {diagnosticoResult.recomendacao}
                </p>
                <div className="flex items-center gap-2 text-blue-600 font-semibold">
                  <Clock className="w-5 h-5" />
                  Tempo Estimado de Preparação: {diagnosticoResult.tempoEstimado}
                </div>
              </div>

              {/* Botão para acessar plataforma */}
              <Button
                onClick={() => router.push("/dashboard")}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                Acessar Plataforma de Estudos
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Oferta Especial */}
          <Card className="shadow-2xl border-4 border-yellow-400">
            <CardContent className="p-6 sm:p-8 md:p-12">
              <div className="text-center mb-8">
                <Badge className="mb-4 bg-yellow-400 text-gray-900 px-4 py-2 text-lg font-bold animate-pulse">
                  OFERTA EXCLUSIVA PARA VOCÊ
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                  Acelere Sua Aprovação com o PMP Prep Master
                </h2>
                <p className="text-lg text-gray-600">
                  Baseado no seu diagnóstico, preparamos uma oferta especial
                </p>
              </div>

              {/* Timer acima dos cards de planos */}
              <div className="flex justify-center mb-8">
                <div className="inline-flex items-center gap-3 bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
                  <Clock className="w-5 h-5 animate-pulse" />
                  <span className="font-semibold">OFERTA EXPIRA EM:</span>
                  <div className="flex gap-2 text-lg font-bold font-mono">
                    <div className="bg-white/20 px-2 py-1 rounded">
                      {formatTime(timeLeft.hours)}
                    </div>
                    <span>:</span>
                    <div className="bg-white/20 px-2 py-1 rounded">
                      {formatTime(timeLeft.minutes)}
                    </div>
                    <span>:</span>
                    <div className="bg-white/20 px-2 py-1 rounded">
                      {formatTime(timeLeft.seconds)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefícios */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  O Que Você Vai Receber:
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { icon: "🎯", title: "Plano de Estudos Personalizado", desc: "Adaptado ao seu nível e tempo disponível" },
                    { icon: "⚡", title: "Método Acelerado", desc: "Reduza seu tempo de preparação em até 60%" },
                    { icon: "📊", title: "3.500+ Questões Comentadas", desc: "Banco atualizado 2025 estilo PMI" },
                    { icon: "🎓", title: "Simulados Oficiais", desc: "Pratique em condições reais de prova" },
                    { icon: "👥", title: "Acompanhamento Personalizado", desc: "Suporte dedicado durante toda sua jornada" },
                    { icon: "🏆", title: "Garantia de Aprovação", desc: "Passe ou continue estudando grátis" }
                  ].map((item, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-500 transition-all">
                      <div className="text-4xl mb-3">{item.icon}</div>
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cards de Planos */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {[
                  {
                    name: "30 Dias",
                    price: "R$ 297",
                    oldPrice: "De R$ 597",
                    period: "por 30 dias",
                    highlight: false
                  },
                  {
                    name: "60 Dias",
                    price: "R$ 397",
                    oldPrice: "De R$ 797",
                    period: "por 60 dias",
                    highlight: "POPULAR"
                  },
                  {
                    name: "90 Dias",
                    price: "R$ 497",
                    oldPrice: "De R$ 997",
                    period: "por 90 dias",
                    highlight: "MELHOR"
                  }
                ].map((plan, index) => (
                  <Card 
                    key={index}
                    className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                      plan.highlight === 'MELHOR'
                        ? 'border-4 border-yellow-400 shadow-2xl ring-4 ring-yellow-200' 
                        : plan.highlight 
                        ? 'border-4 border-blue-400 shadow-xl' 
                        : 'border-2'
                    }`}
                  >
                    {plan.highlight && (
                      <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-xl font-bold text-sm ${
                        plan.highlight === 'MELHOR'
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900'
                          : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                      }`}>
                        {plan.highlight}
                      </div>
                    )}
                    
                    <CardContent className="p-6">
                      <div className="text-center mb-4">
                        <h3 className={`text-xl font-bold mb-2 ${
                          plan.highlight === 'MELHOR'
                            ? 'text-transparent bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text'
                            : 'text-gray-900'
                        }`}>
                          {plan.name}
                        </h3>
                        <div className="mb-2">
                          <span className="text-gray-500 line-through text-sm">{plan.oldPrice}</span>
                        </div>
                        <div className={`text-4xl font-bold mb-2 ${
                          plan.highlight === 'MELHOR'
                            ? 'text-transparent bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text'
                            : 'text-blue-600'
                        }`}>
                          {plan.price}
                        </div>
                        <p className="text-sm text-gray-600">{plan.period}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* CTA */}
              <Button 
                onClick={() => {
                  router.push("/");
                  setTimeout(() => {
                    const plansSection = document.getElementById('plans-section');
                    plansSection?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                size="lg"
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-bold text-xl py-8 rounded-full shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105 group mb-4"
              >
                QUERO GARANTIR MINHA APROVAÇÃO
                <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
              
              <p className="text-center text-sm text-gray-600">
                🔒 Garantia incondicional de 7 dias • Acesso imediato • Sem riscos
              </p>

              {/* Depoimentos */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Quem Seguiu Este Caminho Conseguiu:
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { nome: "Carlos Silva", resultado: "Aprovado em 60 dias", texto: "Estava perdido até fazer o diagnóstico. O plano personalizado foi essencial!" },
                    { nome: "Ana Rodrigues", resultado: "Passou de primeira", texto: "O método acelerado realmente funciona. Economizei meses de estudo!" },
                    { nome: "Pedro Santos", resultado: "Above Target em todos os domínios", texto: "Reprovei 2x antes. Com o PMP Prep Master, passei com louvor!" }
                  ].map((depoimento, index) => (
                    <Card key={index} className="border-2">
                      <CardContent className="p-6">
                        <div className="flex gap-1 mb-3">
                          {[1,2,3,4,5].map((i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-sm text-gray-700 italic mb-4">"{depoimento.texto}"</p>
                        <p className="font-bold text-gray-900">{depoimento.nome}</p>
                        <Badge className="mt-2 bg-green-100 text-green-700">
                          ✓ {depoimento.resultado}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-2xl">
          <CardContent className="p-6 sm:p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-blue-600 text-white px-4 py-2">
                Progresso: {quizStep}/{totalSteps}
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                Diagnóstico Personalizado PMP
              </h2>
              <p className="text-lg text-gray-600">
                Descubra seu nível de preparação e receba um plano personalizado
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(quizStep / totalSteps) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Quiz Content */}
            {renderQuizStep()}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {quizStep > 1 && (
                <Button
                  onClick={() => setQuizStep(prev => prev - 1)}
                  variant="outline"
                  className="flex-1"
                >
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Anterior
                </Button>
              )}
              
              {quizStep < totalSteps ? (
                <Button
                  onClick={() => setQuizStep(prev => prev + 1)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Próxima
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={finalizarQuiz}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  Ver Meu Diagnóstico
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
