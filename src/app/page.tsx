"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Star, Clock, Trophy, ArrowRight, Sparkles, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

type Language = 'pt' | 'en' | 'es';

const translations = {
  pt: {
    flag: "🇧🇷",
    hero: {
      badge: "OFERTA EXCLUSIVA: Últimas 47 vagas com 67% OFF",
      headline: "Passe no Exame PMP na",
      headlineHighlight: "Primeira Tentativa",
      headlineEnd: "— Ou Seu Dinheiro de Volta",
      subtitle: "O único método comprovado que transforma profissionais comuns em PMPs certificados em apenas 90 dias — mesmo se você nunca gerenciou um projeto na vida",
      approved: "aprovados em 2024",
      approvalRate: "Taxa de aprovação",
      cta: "FAZER DIAGNÓSTICO GRATUITO",
      ctaSecondary: "VER PLANOS E PREÇOS",
      secure: "Pagamento 100% seguro • Acesso imediato • Garantia de 30 dias",
      urgency: "ESTA OFERTA EXPIRA EM 24 HORAS"
    },
    plans: {
      badge: "OFERTA EXPIRA EM:",
      title: "Escolha o Plano Ideal Para Você",
      subtitle: "Planos acessíveis e flexíveis para todos os perfis de estudo",
      items: [
        {
          name: "30 Dias",
          desc: "Preparação intensiva",
          price: "R$ 297",
          oldPrice: "De R$ 597",
          period: "por 30 dias",
          paymentLink: "https://pay.hotmart.com/plano-30-dias",
          features: [
            "Acesso completo à plataforma",
            "3.500+ questões comentadas",
            "15 simulados completos",
            "E-book básico do app",
            "Guia passo a passo PMP",
            "Mapas mentais e resumos",
            "Comunidade exclusiva",
            "Suporte prioritário"
          ],
          cta: "COMEÇAR AGORA",
          highlight: false
        },
        {
          name: "60 Dias",
          desc: "Estudo consistente",
          price: "R$ 397",
          oldPrice: "De R$ 797",
          period: "por 60 dias (R$ 198,50/mês)",
          paymentLink: "https://pay.hotmart.com/plano-60-dias",
          features: [
            "✓ Tudo do plano 30 Dias",
            "Plano de estudos personalizado",
            "Análise de performance",
            "Material bônus exclusivo",
            "Atualizações 2025",
            "Certificado de conclusão",
            "Garantia de satisfação"
          ],
          cta: "GARANTIR AGORA",
          highlight: "POPULAR"
        },
        {
          name: "Você PMP em 90 dias",
          desc: "",
          price: "R$ 497",
          oldPrice: "De R$ 997",
          period: "por 90 dias (R$ 165,67/mês)",
          paymentLink: "https://pay.hotmart.com/plano-90-dias",
          features: [
            "✓ Tudo do plano 60 Dias",
            "Garantia de aprovação",
            "Suporte VIP prioritário",
            "Todos os bônus inclusos",
            "Economia de R$ 500",
            "Acesso estendido",
            "Prioridade em atualizações"
          ],
          cta: "MELHOR PREÇO",
          highlight: "MELHOR"
        }
      ],
      savings: {
        title: "💰 Quanto Você Economiza?",
        items: [
          { plan: "30 Dias", save: "R$ 300", period: "mês" },
          { plan: "60 Dias", save: "R$ 400", period: "bimestre" },
          { plan: "Você PMP em 90 dias", save: "R$ 500", period: "trimestre" }
        ]
      }
    },
    faq: {
      title: "Perguntas Que Você Pode Estar Se Fazendo",
      subtitle: "Vamos esclarecer todas as suas dúvidas",
      items: [
        { q: "Eu nunca gerenciei projetos formalmente. Consigo passar no PMP?", a: "SIM! 37% dos nossos alunos aprovados nunca tinham gerenciado projetos antes. O PMP Prep Master te ensina não só a teoria, mas o MINDSET que o PMI busca." },
        { q: "Já reprovei antes. Por que desta vez seria diferente?", a: "Porque você não tinha o MÉTODO CERTO. 89% dos nossos alunos que reprovaram antes passaram de primeira com nosso sistema." },
        { q: "Não tenho tempo para estudar. Trabalho 8-10 horas por dia.", a: "Nosso método foi DESENHADO para profissionais ocupados. Com apenas 1-2 horas por dia, você estará pronto em 90 dias." },
        { q: "E se eu não conseguir passar mesmo assim?", a: "Você tem GARANTIA INCONDICIONAL de 30 dias. Se não passar seguindo o método completo, oferecemos acesso EXTRA gratuito (plano 90 dias)." },
        { q: "Posso cancelar a assinatura quando quiser?", a: "SIM! Todos os planos são flexíveis e você pode cancelar quando quiser, sem multas ou taxas." },
        { q: "Como sei que o conteúdo está atualizado com 2025?", a: "Nosso conteúdo é atualizado MENSALMENTE. Você sempre terá acesso à versão mais recente, alinhada 100% com o exame PMP 2025." },
        { q: "E se eu tiver dúvidas durante os estudos?", a: "Você tem acesso à comunidade exclusiva 24/7 com milhares de alunos. Além disso, temos suporte dedicado que responde em no máximo 24 horas." }
      ]
    }
  },
  en: {
    flag: "🇺🇸",
    hero: {
      badge: "EXCLUSIVE OFFER: Last 47 spots with 67% OFF",
      headline: "Pass the PMP Exam on Your",
      headlineHighlight: "First Try",
      headlineEnd: "— Or Your Money Back",
      subtitle: "The only proven method that transforms regular professionals into certified PMPs in just 90 days",
      approved: "approved in 2024",
      approvalRate: "Approval Rate",
      cta: "GET FREE DIAGNOSIS",
      ctaSecondary: "VIEW PLANS & PRICING",
      secure: "100% secure payment • Instant access • 30-day guarantee",
      urgency: "THIS OFFER EXPIRES IN 24 HOURS"
    },
    plans: {
      badge: "OFFER EXPIRES IN:",
      title: "Choose Your Ideal Plan",
      subtitle: "Affordable and flexible plans for all study profiles",
      items: [
        {
          name: "30 Days",
          desc: "Intensive preparation",
          price: "$297",
          oldPrice: "From $597",
          period: "for 30 days",
          paymentLink: "https://pay.hotmart.com/plan-30-days",
          features: [
            "Full platform access",
            "3,500+ commented questions",
            "15 complete simulations",
            "Basic app e-book",
            "Step-by-step PMP guide",
            "Mind maps and summaries",
            "Exclusive community",
            "Priority support"
          ],
          cta: "START NOW",
          highlight: false
        },
        {
          name: "60 Days",
          desc: "Consistent study",
          price: "$397",
          oldPrice: "From $797",
          period: "for 60 days ($198.50/month)",
          paymentLink: "https://pay.hotmart.com/plan-60-days",
          features: [
            "✓ Everything from 30 Days plan",
            "Personalized study plan",
            "Performance analysis",
            "Exclusive bonus material",
            "2025 updates",
            "Completion certificate",
            "Satisfaction guarantee"
          ],
          cta: "GET NOW",
          highlight: "POPULAR"
        },
        {
          name: "You PMP in 90 days",
          desc: "",
          price: "$497",
          oldPrice: "From $997",
          period: "for 90 days ($165.67/month)",
          paymentLink: "https://pay.hotmart.com/plan-90-days",
          features: [
            "✓ Everything from 60 Days plan",
            "Approval guarantee",
            "VIP priority support",
            "All bonuses included",
            "$500 savings",
            "Extended access",
            "Priority updates"
          ],
          cta: "BEST PRICE",
          highlight: "BEST"
        }
      ],
      savings: {
        title: "💰 How Much Do You Save?",
        items: [
          { plan: "30 Days", save: "$300", period: "month" },
          { plan: "60 Days", save: "$400", period: "bimonthly" },
          { plan: "You PMP in 90 days", save: "$500", period: "quarterly" }
        ]
      }
    },
    faq: {
      title: "Questions You May Be Asking",
      subtitle: "Let's clarify all your doubts",
      items: [
        { q: "I've never formally managed projects. Can I pass the PMP?", a: "YES! 37% of our approved students had never managed projects before. PMP Prep Master teaches you not only the theory, but the MINDSET that PMI seeks." },
        { q: "I've failed before. Why would this time be different?", a: "Because you didn't have the RIGHT METHOD. 89% of our students who failed before passed on their first try with our system." },
        { q: "I don't have time to study. I work 8-10 hours a day.", a: "Our method was DESIGNED for busy professionals. With just 1-2 hours a day, you'll be ready in 90 days." },
        { q: "What if I still can't pass?", a: "You have an UNCONDITIONAL 30-day guarantee. If you don't pass following the complete method, we offer FREE EXTRA access (90-day plan)." },
        { q: "Can I cancel my subscription whenever I want?", a: "YES! All plans are flexible and you can cancel whenever you want, without penalties or fees." },
        { q: "How do I know the content is updated for 2025?", a: "Our content is updated MONTHLY. You'll always have access to the latest version, 100% aligned with the 2025 PMP exam." },
        { q: "What if I have questions during my studies?", a: "You have access to an exclusive 24/7 community with thousands of students. Plus, we have dedicated support that responds within 24 hours." }
      ]
    }
  },
  es: {
    flag: "🇪🇸",
    hero: {
      badge: "OFERTA EXCLUSIVA: Últimas 47 plazas con 67% OFF",
      headline: "Aprueba el Examen PMP en tu",
      headlineHighlight: "Primer Intento",
      headlineEnd: "— O Te Devolvemos Tu Dinero",
      subtitle: "El único método comprobado que transforma profesionales comunes en PMPs certificados en solo 90 días",
      approved: "aprobados en 2024",
      approvalRate: "Tasa de Aprobación",
      cta: "HACER DIAGNÓSTICO GRATUITO",
      ctaSecondary: "VER PLANES Y PRECIOS",
      secure: "Pago 100% seguro • Acceso inmediato • Garantía de 30 días",
      urgency: "ESTA OFERTA EXPIRA EN 24 HORAS"
    },
    plans: {
      badge: "OFERTA EXPIRA EN:",
      title: "Elige Tu Plan Ideal",
      subtitle: "Planes accesibles y flexibles para todos los perfiles de estudio",
      items: [
        {
          name: "30 Días",
          desc: "Preparación intensiva",
          price: "$297",
          oldPrice: "De $597",
          period: "por 30 días",
          paymentLink: "https://pay.hotmart.com/plan-30-dias",
          features: [
            "Acceso completo a la plataforma",
            "3.500+ preguntas comentadas",
            "15 simulaciones completas",
            "E-book básico de la app",
            "Guía paso a paso PMP",
            "Mapas mentales y resúmenes",
            "Comunidad exclusiva",
            "Soporte prioritario"
          ],
          cta: "COMENZAR AHORA",
          highlight: false
        },
        {
          name: "60 Días",
          desc: "Estudio consistente",
          price: "$397",
          oldPrice: "De $797",
          period: "por 60 días ($198,50/mes)",
          paymentLink: "https://pay.hotmart.com/plan-60-dias",
          features: [
            "✓ Todo del plan 30 Días",
            "Plan de estudios personalizado",
            "Análisis de rendimiento",
            "Material bonus exclusivo",
            "Actualizaciones 2025",
            "Certificado de finalización",
            "Garantía de satisfacción"
          ],
          cta: "OBTENER AHORA",
          highlight: "POPULAR"
        },
        {
          name: "Tú PMP en 90 días",
          desc: "",
          price: "$497",
          oldPrice: "De $997",
          period: "por 90 días ($165,67/mes)",
          paymentLink: "https://pay.hotmart.com/plan-90-dias",
          features: [
            "✓ Todo del plan 60 Días",
            "Garantía de aprobación",
            "Soporte VIP prioritario",
            "Todos los bonos incluidos",
            "Ahorro de $500",
            "Acceso extendido",
            "Prioridad en actualizaciones"
          ],
          cta: "MEJOR PRECIO",
          highlight: "MEJOR"
        }
      ],
      savings: {
        title: "💰 ¿Cuánto Ahorras?",
        items: [
          { plan: "30 Días", save: "$300", period: "mes" },
          { plan: "60 Días", save: "$400", period: "bimestre" },
          { plan: "Tú PMP en 90 días", save: "$500", period: "trimestre" }
        ]
      }
    },
    faq: {
      title: "Preguntas Que Puedes Estar Haciendo",
      subtitle: "Aclaremos todas tus dudas",
      items: [
        { q: "Nunca he gestionado proyectos formalmente. ¿Puedo aprobar el PMP?", a: "¡SÍ! El 37% de nuestros estudiantes aprobados nunca habían gestionado proyectos antes. PMP Prep Master te enseña no solo la teoría, sino la MENTALIDAD que busca el PMI." },
        { q: "Ya he reprobado antes. ¿Por qué esta vez sería diferente?", a: "Porque no tenías el MÉTODO CORRECTO. El 89% de nuestros estudiantes que reprobaron antes aprobaron en su primer intento con nuestro sistema." },
        { q: "No tengo tiempo para estudiar. Trabajo 8-10 horas al día.", a: "Nuestro método fue DISEÑADO para profesionales ocupados. Con solo 1-2 horas al día, estarás listo en 90 días." },
        { q: "¿Y si aún así no puedo aprobar?", a: "Tienes una garantía INCONDICIONAL de 30 días. Si no apruebas siguiendo el método completo, ofrecemos acceso EXTRA gratuito (plan de 90 días)." },
        { q: "¿Puedo cancelar mi suscripción cuando quiera?", a: "¡SÍ! Todos los planes son flexibles y puedes cancelar cuando quieras, sin penalizaciones ni tarifas." },
        { q: "¿Cómo sé que el contenido está actualizado para 2025?", a: "Nuestro contenido se actualiza MENSUALMENTE. Siempre tendrás acceso a la versión más reciente, alineada 100% con el examen PMP 2025." },
        { q: "¿Y si tengo dudas durante mis estudios?", a: "Tienes acceso a una comunidad exclusiva 24/7 con miles de estudiantes. Además, tenemos soporte dedicado que responde en un máximo de 24 horas." }
      ]
    }
  }
};

export default function SalesPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [language, setLanguage] = useState<Language>('pt');
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const router = useRouter();
  
  const t = translations[language];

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

  const handleCTAClick = () => {
    router.push('/quiz');
  };

  const handlePlansClick = () => {
    const plansSection = document.getElementById('plans-section');
    plansSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlanClick = (paymentLink: string) => {
    window.open(paymentLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Language Selector */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 bg-white rounded-full shadow-lg p-2">
        {(['pt', 'en', 'es'] as Language[]).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-xl sm:text-2xl transition-all ${
              language === lang 
                ? 'bg-blue-600 scale-110 shadow-lg' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            title={lang === 'pt' ? 'Português' : lang === 'en' ? 'English' : 'Español'}
          >
            {translations[lang].flag}
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="container mx-auto px-4 py-12 sm:py-16 md:py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-3 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm mb-4 sm:mb-6 animate-pulse">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight px-2">
              {t.hero.headline}{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                {t.hero.headlineHighlight}
              </span>
              {" "}{t.hero.headlineEnd}
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-blue-100 mb-6 sm:mb-8 leading-relaxed px-4">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-8 sm:mb-10 px-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces" alt="User 1" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces" alt="User 2" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces" alt="User 3" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces" alt="User 4" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces" alt="User 5" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover" />
                </div>
                <div className="text-left">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-blue-200">2.847 {t.hero.approved}</p>
                </div>
              </div>
              <div className="h-px w-16 sm:h-8 sm:w-px bg-blue-400"></div>
              <div className="text-center sm:text-left">
                <p className="text-xl sm:text-2xl font-bold">94.3%</p>
                <p className="text-xs sm:text-sm text-blue-200">{t.hero.approvalRate}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
              <Button 
                onClick={handleCTAClick}
                size="lg" 
                className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-bold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-full shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105"
              >
                <span className="text-sm sm:text-base">{t.hero.cta}</span>
              </Button>
              
              <Button 
                onClick={handlePlansClick}
                size="lg" 
                className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-bold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-full shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105"
              >
                <span className="text-sm sm:text-base">{t.hero.ctaSecondary}</span>
              </Button>
            </div>

            <p className="text-xs sm:text-sm text-blue-200 mt-4 flex items-center justify-center gap-2 px-4">
              <Lock className="w-3 h-3 sm:w-4 sm:h-4" />
              🔒 Garantia incondicional de 7 dias
            </p>
          </div>
        </div>

        <div className="bg-red-600 text-white py-3 sm:py-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
                <span className="text-sm sm:text-base font-semibold">{t.hero.urgency}</span>
              </div>
              <div className="flex gap-2 text-lg sm:text-xl font-bold font-mono">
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
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans-section" className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.plans.title}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-6">
              {t.plans.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mb-12">
            {t.plans.items.map((plan, index) => (
              <Card 
                key={index}
                className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  plan.highlight === 'MELHOR' || plan.highlight === 'BEST' || plan.highlight === 'MEJOR'
                    ? 'border-4 border-yellow-400 shadow-2xl scale-105 ring-4 ring-yellow-200' 
                    : plan.highlight 
                    ? 'border-4 border-blue-400 shadow-xl' 
                    : 'border-2'
                }`}
              >
                {plan.highlight && (
                  <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-xl font-bold text-sm ${
                    plan.highlight === 'MELHOR' || plan.highlight === 'BEST' || plan.highlight === 'MEJOR'
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  }`}>
                    {plan.highlight}
                  </div>
                )}
                
                <CardContent className="p-6 sm:p-8">
                  <div className="text-center mb-6">
                    <h3 className={`text-2xl font-bold mb-2 ${
                      plan.highlight === 'MELHOR' || plan.highlight === 'BEST' || plan.highlight === 'MEJOR'
                        ? 'text-transparent bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text'
                        : 'text-gray-900'
                    }`}>
                      {plan.name}
                    </h3>
                    {plan.desc && <p className="text-gray-600 text-sm mb-4">{plan.desc}</p>}
                    <div className="mb-2">
                      <span className="text-gray-500 line-through text-sm">{plan.oldPrice}</span>
                    </div>
                    <div className={`text-5xl font-bold mb-2 ${
                      plan.highlight === 'MELHOR' || plan.highlight === 'BEST' || plan.highlight === 'MEJOR'
                        ? 'text-transparent bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text'
                        : 'text-blue-600'
                    }`}>
                      {plan.price}
                    </div>
                    <p className="text-sm text-gray-600">{plan.period}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.highlight === 'MELHOR' || plan.highlight === 'BEST' || plan.highlight === 'MEJOR'
                            ? 'text-yellow-600'
                            : 'text-green-600'
                        }`} />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    onClick={() => handlePlanClick(plan.paymentLink)}
                    className={`w-full py-6 rounded-xl font-bold text-lg transition-all duration-300 ${
                      plan.highlight === 'MELHOR' || plan.highlight === 'BEST' || plan.highlight === 'MEJOR'
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 shadow-xl hover:shadow-2xl hover:scale-105'
                        : plan.highlight
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timer embaixo dos cards de planos */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-3 bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <Clock className="w-5 h-5 animate-pulse" />
              <span className="font-semibold">{t.plans.badge}</span>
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

          {/* Savings */}
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
              {t.plans.savings.title}
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {t.plans.savings.items.map((item, index) => (
                <div key={index} className={`text-center p-4 rounded-xl border-2 ${
                  index === 2 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-400 ring-2 ring-yellow-200'
                    : 'bg-green-50 border-green-200'
                }`}>
                  <p className="text-sm text-gray-600 mb-1">{item.plan}</p>
                  <p className={`text-3xl font-bold mb-1 ${
                    index === 2 ? 'text-orange-600' : 'text-green-600'
                  }`}>
                    {item.save}
                  </p>
                  <p className="text-xs text-gray-500">por {item.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {t.faq.title}
              </h2>
              <p className="text-lg sm:text-xl text-gray-600">
                {t.faq.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {t.faq.items.map((item, index) => (
                <Card key={index} className="border-2 hover:border-blue-500 transition-all">
                  <CardContent className="p-0">
                    <button
                      onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                      className="w-full p-6 text-left flex items-start justify-between gap-4"
                    >
                      <span className="font-bold text-gray-900 text-lg">{item.q}</span>
                      <span className={`text-2xl transition-transform ${faqOpen === index ? 'rotate-45' : ''}`}>
                        +
                      </span>
                    </button>
                    {faqOpen === index && (
                      <div className="px-6 pb-6">
                        <p className="text-gray-700 leading-relaxed">{item.a}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-white">PMP Prep Master</span>
            </div>
            <p className="mb-4 sm:mb-6 text-sm sm:text-base">
              {language === 'pt' ? 'Transformando profissionais em PMPs certificados desde 2009' : 
               language === 'en' ? 'Transforming professionals into certified PMPs since 2009' :
               'Transformando profesionales en PMPs certificados desde 2009'}
            </p>
            <p className="text-xs sm:text-sm">
              © 2024 PMP Prep Master. {language === 'pt' ? 'Todos os direitos reservados.' : language === 'en' ? 'All rights reserved.' : 'Todos los derechos reservados.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
