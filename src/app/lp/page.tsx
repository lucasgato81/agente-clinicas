'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  FileText,
  Wrench,
  ArrowRight,
  Check,
  X as XIcon,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldAlert,
  Mail,
  ClipboardCheck,
  Layers,
  Zap,
  Award,
  BadgeCheck,
} from 'lucide-react';

const WHATSAPP_NUMBER = '5519981026603';

type ClinicMoment =
  | 'opening'
  | 'renewal'
  | 'operating'
  | 'notified'
  | 'network';

type ClinicSize = 'solo' | 'clinic' | 'network';

interface DiagnosticItem {
  id: string;
  label: string;
  lawRef: string;
  weight: number;
}

const DIAGNOSTIC_ITEMS: DiagnosticItem[] = [
  {
    id: 'pops',
    label: 'Os 8 POPs obrigatórios estão personalizados com CNPJ/RT e assinados pela equipe?',
    lawRef: 'RDC 1002/2025 Art. 16 e 21',
    weight: 25,
  },
  {
    id: 'cme',
    label: 'Cada ciclo de autoclave tem registro fotográfico/documental de fita Classe 5 e teste biológico semanal?',
    lawRef: 'RDC 1002/2025 Art. 38',
    weight: 25,
  },
  {
    id: 'traceability',
    label: 'A clínica consegue rastrear qual lote/kit estéril foi usado em cada paciente?',
    lawRef: 'RDC 15/2012 & RDC 1002',
    weight: 20,
  },
  {
    id: 'reports',
    label: 'Laudo radiométrico do Raio-X, manutenção do compressor (NR-13) e validação da autoclave estão em dia?',
    lawRef: 'Exigência VISA / NR-13',
    weight: 15,
  },
  {
    id: 'dossier',
    label: 'Se o fiscal chegar hoje, você entrega o Dossiê Sanitário completo organizado em menos de 5 minutos?',
    lawRef: 'Prontidão de Vistoria VISA',
    weight: 15,
  },
];

const MOMENT_OPTIONS: { id: ClinicMoment; label: string; tag: string }[] = [
  { id: 'opening', label: 'Abrindo consultório / 1º Alvará', tag: 'Mais urgente' },
  { id: 'renewal', label: 'Renovando Alvará Sanitário', tag: 'Prazo próximo' },
  { id: 'notified', label: 'Recebi notificação / prazo da VISA', tag: 'Prioridade máxima' },
  { id: 'operating', label: 'Já atendo e quero adequar à RDC 1002', tag: 'Prevenção' },
  { id: 'network', label: 'Rede ou Franquia (várias unidades)', tag: 'Corporativo' },
];

const SIZE_OPTIONS: { id: ClinicSize; label: string; sub: string }[] = [
  { id: 'solo', label: '1 Cadeira', sub: 'Consultório Solo' },
  { id: 'clinic', label: '2 a 4 Cadeiras', sub: 'Clínica Plena' },
  { id: 'network', label: '5+ Cadeiras / Filiais', sub: 'Redes & Policlínicas' },
];

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function LandingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('annual');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [chairsCount, setChairsCount] = useState<number>(2);
  const [activeTabFeature, setActiveTabFeature] = useState<
    'dossier' | 'pops' | 'cme' | 'labels' | 'equipments'
  >('dossier');

  // Estado do Mini-Diagnóstico Interativo de Prontidão VISA
  const [diagMoment, setDiagMoment] = useState<ClinicMoment>('opening');
  const [diagSize, setDiagSize] = useState<ClinicSize>('solo');
  const [diagCity, setDiagCity] = useState<string>('');
  const [diagClinicName, setDiagClinicName] = useState<string>('');
  const [diagAnswers, setDiagAnswers] = useState<Record<string, boolean>>({
    pops: false,
    cme: false,
    traceability: false,
    reports: false,
    dossier: false,
  });

  const toggleDiagAnswer = (id: string, value: boolean) => {
    setDiagAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const diagnosticResult = useMemo(() => {
    const score = DIAGNOSTIC_ITEMS.reduce(
      (acc, item) => acc + (diagAnswers[item.id] ? item.weight : 0),
      0
    );
    const missingItems = DIAGNOSTIC_ITEMS.filter((item) => !diagAnswers[item.id]);

    let riskLabel = 'RISCO CRÍTICO DE PENDÊNCIA NA VISA';
    let riskTone: 'rose' | 'amber' | 'emerald' = 'rose';
    if (score >= 80) {
      riskLabel = 'BOA BASE — FALTAM AJUSTES DE BLINDAGEM';
      riskTone = 'emerald';
    } else if (score >= 45) {
      riskLabel = 'RISCO MODERADO — LACUNAS AUDITÁVEIS';
      riskTone = 'amber';
    }

    const recommendedSetup =
      diagSize === 'solo'
        ? 'Adequação Expressa Solo (R$ 1.490)'
        : diagSize === 'clinic'
        ? 'Adequação Expressa Clínica Plena (R$ 2.490)'
        : 'Implantação Corporativa para Redes (Sob consulta)';

    const recommendedMonthly =
      diagSize === 'solo'
        ? 'Gestão Contínua Solo (a partir de R$ 247/mês)'
        : diagSize === 'clinic'
        ? 'Gestão Contínua Clínica Pro (a partir de R$ 417/mês)'
        : 'Gestão Multi-Unidades (a partir de R$ 597/mês por unidade)';

    const momentLabel =
      MOMENT_OPTIONS.find((m) => m.id === diagMoment)?.label || 'Adequação RDC 1002/2025';
    const sizeLabel =
      SIZE_OPTIONS.find((s) => s.id === diagSize)?.label || 'Consultório';

    const missingListText =
      missingItems.length > 0
        ? missingItems.map((m) => `- ${m.lawRef}: ${m.label}`).join('\n')
        : '- Nenhuma pendência marcada (revisão preventiva completa)';

    const whatsappSummary = [
      'Olá! Fiz o Diagnóstico de Prontidão VISA no site da OdontoShield e quero receber o plano de adequação:',
      '',
      diagClinicName.trim() ? `*Clínica:* ${diagClinicName.trim()}` : null,
      diagCity.trim() ? `*Cidade/UF:* ${diagCity.trim()}` : null,
      `*Momento:* ${momentLabel}`,
      `*Porte:* ${sizeLabel}`,
      `*Prontidão estimada:* ${score}% (${riskLabel})`,
      '',
      '*Pendências apontadas:*',
      missingListText,
      '',
      `*Pacote sugerido:* ${recommendedSetup} + ${recommendedMonthly}`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return {
      score,
      missingItems,
      riskLabel,
      riskTone,
      recommendedSetup,
      recommendedMonthly,
      whatsappUrl: buildWhatsAppUrl(whatsappSummary),
    };
  }, [diagAnswers, diagCity, diagClinicName, diagMoment, diagSize]);

  const setupPackages = [
    {
      id: 'SETUP_SOLO',
      name: 'Adequação Expressa Solo',
      badge: '1 Cadeira • Destrave seu Alvará',
      price: '1.490',
      installment: 'ou 3x de R$ 496 sem juros • pagamento único',
      description:
        'Para dentistas abrindo o primeiro consultório ou renovando o Alvará Sanitário sem gastar R$ 5.000 em consultoria tradicional.',
      deliverables: [
        'Entrevista guiada de 15 min para mapear seu consultório',
        '8 POPs obrigatórios da RDC 1002 personalizados com CNPJ, CRO e RT',
        'Cadastro completo da autoclave, equipamentos e kits padronizados',
        'Coleta assistida das assinaturas digitais do RT e equipe ASB/TSB',
        'Treinamento rápido em vídeo (60s) para a auxiliar operar sem erro',
        'Dossiê Sanitário inicial organizado em PDF e pronto para vistoria em até 48h',
      ],
      ctaText: 'Quero Adequar Meu Consultório Solo',
      whatsappText:
        'Olá! Quero saber como contratar a Adequação Expressa Solo (R$ 1.490) para organizar meu Alvará e RDC 1002/2025.',
      highlight: false,
    },
    {
      id: 'SETUP_CLINIC',
      name: 'Adequação Expressa Clínica Plena',
      badge: '2 a 4 Cadeiras • Mais Procurado',
      price: '2.490',
      installment: 'ou 3x de R$ 830 sem juros • pagamento único',
      description:
        'Estruturação completa de ponta a ponta para clínicas em abertura, renovação de licença ou adequação urgente à RDC 1002/2025.',
      deliverables: [
        'Tudo da Adequação Solo + múltiplas salas, autoclaves e operadores',
        'Auditoria documental dos laudos (Raio-X, NR-13, validação térmica e alvarás)',
        'Mapeamento do fluxo CME + catálogo de instrumentais críticos e kits',
        'Implantação da rastreabilidade por Código Curto / QR Code sem impressora cara',
        'Homologação assistida dos 8 POPs com hash SHA-256 para toda a equipe',
        'Pré-auditoria simulada com checklist de prontidão + Dossiê VISA consolidado',
      ],
      ctaText: 'Quero Destravar o Alvará da Minha Clínica',
      whatsappText:
        'Olá! Quero contratar a Adequação Expressa Clínica Plena (R$ 2.490) para adequar minha clínica à RDC 1002/2025.',
      highlight: true,
    },
  ];

  const recurringPlans = [
    {
      id: 'SOLO',
      name: 'Gestão Contínua Solo',
      badge: 'Para 1 Cadeira',
      description:
        'Mantém o consultório organizado o ano inteiro sem depender da memória do dentista ou da auxiliar.',
      priceMonthly: 297,
      priceAnnualMonthly: 247,
      features: [
        'Plataforma OdontoShield 100% inclusa (1 consultório e 1 autoclave)',
        'Organização contínua de ciclos CME com fotos periciais por 5 anos',
        'Alertas proativos no WhatsApp (teste biológico semanal e vencimentos)',
        'Rastreabilidade de kits por Código Curto (#2610-P01) ou etiquetas Pimaco',
        'Atualização dos 8 POPs e revalidação de ciência da equipe',
        'Emissão ilimitada do Dossiê VISA atualizado em 1 clique',
      ],
      ctaText: 'Ativar Gestão Solo no WhatsApp',
      whatsappText:
        'Olá! Tenho interesse na Gestão Contínua Solo (a partir de R$ 247/mês) para manter meu consultório conforme a RDC 1002.',
      popular: false,
    },
    {
      id: 'PRO',
      name: 'Gestão Contínua Clínica Pro',
      badge: 'O Mais Escolhido',
      description:
        'Seu departamento de biossegurança rodando nos bastidores para clínicas de 2 a 4 cadeiras com alta rotina.',
      priceMonthly: 497,
      priceAnnualMonthly: 417,
      features: [
        'Plataforma OdontoShield completa (até 4 cadeiras e autoclaves ilimitadas)',
        'Revisão mensal assistida do painel de prontidão RDC 1002/2025',
        'Cobrança ativa no WhatsApp para testes biológicos, POPs e laudos a vencer',
        'Gestão de calendário de laudos técnicos (Raio-X, NR-13 e calibração)',
        'Leitor de câmera na cadeira (vínculo do kit ao paciente em 2 segundos)',
        'Suporte prioritário no WhatsApp quando houver vistoria da VISA',
      ],
      ctaText: 'Falar Sobre Gestão Clínica Pro',
      whatsappText:
        'Olá! Quero conhecer a Gestão Contínua Clínica Pro (a partir de R$ 417/mês) para blindar minha clínica na RDC 1002/2025.',
      popular: true,
    },
    {
      id: 'ENTERPRISE',
      name: 'Redes & Franquias',
      badge: 'Multi-unidades • 5+ Cadeiras',
      description:
        'Padronização de licenciamento para abertura de novas unidades e governança sanitária centralizada na matriz.',
      priceMonthly: 597,
      priceAnnualMonthly: 597,
      customPricePrefix: 'A partir de ',
      customPriceSuffix: '/mês por unidade',
      features: [
        'Playbook replicável para abrir novas filiais com documentação pronta',
        'Dashboard centralizado da Matriz com índice de conformidade por unidade',
        'Alerta antecipado de risco sanitário por filial antes da fiscalização',
        'Implantação assistida por unidade + treinamento padronizado de ASBs',
        'Governança de NSP (Segurança do Paciente) e incidentes por unidade',
        'Canal VIP de suporte e condições progressivas por volume de unidades',
      ],
      ctaText: 'Solicitar Proposta para Rede',
      whatsappText:
        'Olá! Represento uma rede/franquia odontológica e quero uma proposta da OdontoShield para padronizar nossas unidades.',
      popular: false,
    },
  ];

  const faqs = [
    {
      q: 'Qual a diferença entre a OdontoShield (OaaS) e uma consultoria sanitária tradicional?',
      a: 'Consultorias tradicionais costumam cobrar de R$ 4.000 a R$ 8.000 por visitas pontuais e entregam uma pasta física estática que fica desatualizada na semana seguinte. Na OdontoShield, combinamos operação assistida com nossa plataforma digital: estruturamos seus 8 POPs, equipamentos e Dossiê VISA em até 48h por uma fração do custo e mantemos sua rotina monitorada mês a mês pelo WhatsApp.',
    },
    {
      q: 'Vocês garantem 100% de aprovação do Alvará na Vigilância Sanitária?',
      a: 'Trabalhamos com seriedade regulatória: a concessão do Alvará Sanitário depende sempre da análise da Vigilância Sanitária municipal e também das condições físicas/estruturais do imóvel. O que a OdontoShield entrega é organização completa, rastreabilidade, POPs homologados, registro pericial de CME e prontidão documental alinhados à RDC 1002/2025 e RDC 15/2012 — eliminando as falhas de documentação que mais geram pendências e atrasos.',
    },
    {
      q: 'Minha ASB tem pouca afinidade com tecnologia. Ela vai precisar aprender um software complexo?',
      a: 'Não! Esse é exatamente o ponto do nosso modelo. Nós fazemos toda a configuração inicial da clínica, cadastramos os kits e equipamentos e entregamos o fluxo reduzido a poucos toques no celular — além de lembretes guiados no WhatsApp e vídeos curtos de 60 segundos para a equipe. Sua auxiliar não perde tempo montando planilhas ou documentos.',
    },
    {
      q: 'Já uso Simples Dental, Clinicorp ou Dental Office. Por que preciso da OdontoShield?',
      a: 'Os softwares de gestão tradicionais resolvem a recepção: agenda, financeiro e odontograma. Eles não descem até a sala de esterilização, não guardam prova fotográfica da fita Classe 5 e do teste biológico por 5 anos, nem estruturam POPs, laudos NR-13 e o Dossiê VISA. A OdontoShield complementa seu ERP cuidando exclusivamente da blindagem sanitária.',
    },
    {
      q: 'Preciso comprar uma impressora térmica cara para fazer a rastreabilidade?',
      a: 'Não. Criamos o sistema de Código Curto inteligente (ex: #2610-P01), que pode ser anotado com caneta permanente direto no papel grau cirúrgico em segundos. Se a clínica já tiver impressora térmica ou quiser usar folhas Pimaco A4 comuns, o sistema também gera etiquetas com QR Code prontas.',
    },
    {
      q: 'O fiscal da Vigilância Sanitária aceita o Dossiê e o livro de autoclave digitais?',
      a: 'Sim. A RDC 1002/2025 e a RDC 15/2012 autorizam registros informatizados desde que garantam rastreabilidade, integridade e guarda pelo prazo mínimo legal de 5 anos. O Dossiê consolidado em PDF com ordem cronológica, fotos legíveis e assinaturas digitais agiliza a conferência durante a vistoria.',
    },
  ];

  // Cálculos da Calculadora de Economia (Consultoria Tradicional vs OdontoShield OaaS)
  const traditionalConsultingCost = chairsCount === 1 ? 3800 : chairsCount <= 4 ? 5800 : 9500;
  const odontoSetupCost = chairsCount === 1 ? 1490 : chairsCount <= 4 ? 2490 : 3900;
  const odontoMonthlyCost = chairsCount === 1 ? 247 : chairsCount <= 4 ? 417 : 597;
  const immediateSavings = traditionalConsultingCost - odontoSetupCost;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* ============================================================== */}
      {/* 1. HEADER NAVEGAÇÃO PÚBLICA                                    */}
      {/* ============================================================== */}
      <header className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/lp" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition">
              <ShieldCheck className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-emerald-100 to-cyan-300 bg-clip-text text-transparent">
                  OdontoShield
                </span>
                <span className="text-[10px] font-bold uppercase bg-emerald-950 text-emerald-300 border border-emerald-700/80 px-2 py-0.5 rounded-full">
                  RDC 1002/2025
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">
                Regularização & Gestão Sanitária Assistida
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-7 text-sm font-medium text-slate-300">
            <a href="#comparativo" className="hover:text-emerald-400 transition">
              Por que OaaS
            </a>
            <a href="#como-funciona" className="hover:text-emerald-400 transition">
              O que Entregamos
            </a>
            <a href="#diagnostico" className="hover:text-emerald-400 transition">
              Diagnóstico VISA
            </a>
            <a href="#planos" className="hover:text-emerald-400 transition">
              Investimento
            </a>
            <a href="#faq" className="hover:text-emerald-400 transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <Link
              href="/"
              className="px-3.5 py-2 text-xs font-semibold rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition hidden sm:inline-flex"
            >
              Área do Cliente
            </Link>
            <a
              href="#diagnostico"
              className="px-4 py-2.5 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition transform active:scale-95 flex items-center space-x-1.5"
            >
              <span>Diagnóstico Grátis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-24 md:space-y-32">
        {/* ============================================================== */}
        {/* 2. HERO SECTION — CUNHA OaaS (ALVARÁ + RDC 1002/2025)          */}
        {/* ============================================================== */}
        <section className="relative pt-12 md:pt-20 pb-12 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] bg-emerald-500/15 blur-[150px] pointer-events-none rounded-full" />
          <div className="absolute top-1/3 left-1/4 w-[320px] h-[320px] bg-cyan-500/10 blur-[130px] pointer-events-none rounded-full" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900 border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Abertura ou Renovação de Alvará • Adequação Completa à RDC 1002/2025</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Seu <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Dossiê VISA e rotina RDC 1002 prontos</span> — sem você precisar operar mais um software.
            </h1>

            <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Dentistas não querem mais um aplicativo para a ASB esquecer de preencher. Nós{' '}
              <strong className="text-white font-semibold">
                estruturamos toda a documentação sanitária da sua clínica em até 48h
              </strong>{' '}
              (8 POPs personalizados, CME, rastreabilidade e laudos) e mantemos sua operação em dia mês a mês com acompanhamento proativo no WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href="#diagnostico"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:brightness-110 text-slate-950 font-black text-sm sm:text-base rounded-2xl shadow-xl shadow-emerald-500/25 transition transform active:scale-95 flex items-center justify-center space-x-2"
              >
                <ClipboardCheck className="w-5 h-5" />
                <span>FAZER DIAGNÓSTICO DE PRONTIDÃO GRÁTIS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/rastrear?token=ODONTO-20261024-001"
                target="_blank"
                className="w-full sm:w-auto px-6 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-bold text-sm rounded-2xl transition flex items-center justify-center space-x-2 group"
              >
                <QrCode className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
                <span>Ver Exemplo de Rastreabilidade</span>
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-9 text-xs text-slate-400 font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dossiê inicial pronto em até 48h</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Até 60% mais acessível que consultoria tradicional</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dispensa impressora térmica</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Alinhado à RDC 1002/2025 e RDC 15/2012</span>
              </div>
            </div>

            {/* Fluxo Visual OaaS: Resultado Entregue em 3 Etapas */}
            <div className="pt-8 max-w-4xl mx-auto">
              <div className="relative rounded-3xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 shadow-2xl overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-800 text-xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                    <span className="font-mono text-[11px] text-slate-300">
                      MODELO OaaS • VOCÊ CONTRATA O RESULTADO, NÃO O TRABALHO
                    </span>
                  </div>
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    ✓ PRONTIDÃO DOCUMENTAL RDC 1002
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                      Passo 1 • 15 minutos
                    </span>
                    <div className="text-base font-bold text-white">Coleta Rápida da Clínica</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Você responde ao diagnóstico e envia os dados básicos (CNPJ, CRO, equipamentos e equipe). Nada de preencher dezenas de telas.
                    </p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/40 space-y-2">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                      Passo 2 • Até 48 horas
                    </span>
                    <div className="text-base font-bold text-white">Estruturação Completa</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Entregamos os 8 POPs personalizados, catálogo de kits/autoclaves configurado, assinaturas da equipe e o Dossiê VISA inicial pronto.
                    </p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                      Passo 3 • Todo mês
                    </span>
                    <div className="text-base font-bold text-white">Rotina Blindada no WhatsApp</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Alertas proativos de teste biológico, validade de laudos e revisões mensais mantêm o Dossiê pronto para qualquer fiscalização.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. COMPARATIVO: CONSULTORIA vs SAAS COMUM vs ODONTOSHIELD OaaS */}
        {/* ============================================================== */}
        <section id="comparativo" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Por que o modelo tradicional trava clínicas
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Consultoria cara ou software abandonado? Existe um terceiro caminho.
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Compare o custo e o esforço real para deixar seu consultório em conformidade com a RDC 1002/2025.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Consultoria tradicional / Caderno */}
            <div className="bg-slate-900/60 border border-rose-500/25 rounded-3xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/30 px-2.5 py-1 rounded-full">
                  Modelo Antigo
                </span>
                <ShieldAlert className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Caderno + Consultoria Manual</h3>
                <p className="text-xs text-slate-400 mt-1">R$ 4.000 a R$ 8.000+ por projeto pontual</p>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Demora semanas para entregar uma pasta de POPs que ninguém revisa depois.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Fitas químicas coladas com durex desbotam e perdem valor probatório.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Laudos de Raio-X e NR-13 vencem sem nenhum alerta automático.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Sem rastreabilidade real do kit estéril até o prontuário do paciente.</span>
                </li>
              </ul>
            </div>

            {/* Software comum (SaaS) */}
            <div className="bg-slate-900/60 border border-amber-500/25 rounded-3xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-full">
                  Só Ferramenta
                </span>
                <Layers className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Software Comum (Faça Você Mesmo)</h3>
                <p className="text-xs text-slate-400 mt-1">Você paga assinatura e herda todo o trabalho</p>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Entrega telas vazias: o dentista perde noites configurando tudo do zero.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Na correria clínica, a equipe esquece de preencher e o sistema fica abandonado.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>ERPs (agenda/financeiro) não resolvem CME, POPs nem exigências da VISA.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Na véspera da vistoria, a clínica descobre que metade dos registros falta.</span>
                </li>
              </ul>
            </div>

            {/* OdontoShield OaaS */}
            <div className="bg-gradient-to-b from-slate-900 to-emerald-950/30 border-2 border-emerald-500/60 rounded-3xl p-6 space-y-5 shadow-xl shadow-emerald-950/30 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded-full">
                  Resultado Entregue (OaaS)
                </span>
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">OdontoShield Assistido</h3>
                <p className="text-xs text-emerald-300/90 mt-1">
                  Tecnologia + operação dedicada para sua clínica
                </p>
              </div>
              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Nós fazemos o setup em até 48h:</strong> 8 POPs, equipamentos, kits e Dossiê inicial prontos.
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Rotina leve de 30 segundos:</strong> fotos periciais da CME salvas em nuvem por 5 anos com carimbo de data/hora.
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Acompanhamento ativo no WhatsApp:</strong> cobramos testes biológicos, assinaturas e renovações antes de vencer.
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Dossiê VISA em 1 clique:</strong> pronto para abertura, renovação de alvará ou vistoria surpresa.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 4. OS 5 ENTREGÁVEIS REAIS DA OPERAÇÃO                          */}
        {/* ============================================================== */}
        <section id="como-funciona" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              O que você recebe na prática
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Os 5 pilares da sua prontidão para a RDC 1002/2025
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Tudo centralizado na plataforma OdontoShield — configurada pela nossa equipe para a realidade do seu consultório.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 border-b border-slate-800 pb-4">
            {[
              { id: 'dossier' as const, label: '1. Dossiê VISA & Alvará', icon: ShieldCheck },
              { id: 'pops' as const, label: '2. 8 POPs Personalizados', icon: FileText },
              { id: 'cme' as const, label: '3. Livro Digital CME', icon: Sparkles },
              { id: 'labels' as const, label: '4. Rastreabilidade Fácil', icon: QrCode },
              { id: 'equipments' as const, label: '5. Laudos Raio-X & NR-13', icon: Wrench },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabFeature(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center space-x-2 cursor-pointer ${
                    activeTabFeature === tab.id
                      ? 'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20'
                      : 'text-slate-400 hover:text-white bg-slate-900 border border-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10">
            {activeTabFeature === 'dossier' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Prontidão de Abertura e Vistoria
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Dossiê Sanitário Consolidado em 1 Clique
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Seja para protocolar a abertura/renovação do Alvará Sanitário ou receber uma fiscalização na recepção, você gera um PDF consolidado com índice de conformidade, histórico de autoclaves, laudos de equipamentos e os 8 POPs assinados.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-400">
                    <li className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Painel de Prontidão RDC 1002/2025 com checklist exato de pendências.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Organização cronológica que facilita a conferência do auditor.</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-emerald-950/60 to-slate-950 p-6 rounded-2xl border border-emerald-500/40 text-center space-y-3">
                  <FileText className="w-12 h-12 text-emerald-400 mx-auto" />
                  <div className="font-bold text-white text-base">Dossiê Sanitário RDC 1002/2025</div>
                  <div className="text-xs text-slate-400">
                    Dados da Clínica & RT • Livro CME • Laudos NR-13 & Radiométrico • 8 POPs Homologados
                  </div>
                  <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold">
                    Entregue configurado pela equipe OdontoShield
                  </div>
                </div>
              </div>
            )}

            {activeTabFeature === 'pops' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Documentação Obrigatória (Art. 16 e 21)
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    8 POPs Personalizados com Assinatura Digital da Equipe
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Entregamos os 8 Procedimentos Operacionais Padrão essenciais já preenchidos com a Razão Social, CNPJ, CRO-PJ e Responsável Técnico da sua clínica. Sua equipe assina direto na tela do celular com registro de data, hora e hash SHA-256.
                  </p>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
                  <div className="p-2.5 bg-slate-900 rounded-lg flex justify-between items-center text-slate-300">
                    <span>POP-BIO-01: Desinfecção de Superfícies e Consultório</span>
                    <span className="text-emerald-400 font-bold">Homologado</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg flex justify-between items-center text-slate-300">
                    <span>POP-CME-04: Operação de Autoclave e Monitoramento</span>
                    <span className="text-emerald-400 font-bold">Homologado</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg flex justify-between items-center text-slate-300">
                    <span>POP-NSP-05: Acidentes com Perfurocortantes e NSP</span>
                    <span className="text-emerald-400 font-bold">Homologado</span>
                  </div>
                </div>
              </div>
            )}

            {activeTabFeature === 'cme' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    CME & Prova Fotográfica por 5 Anos
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Livro Digital de Autoclave que Não Desbota
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    A ASB registra a foto do integrador químico Classe 5 e da ampola do teste biológico incubado em menos de 30 segundos. Tudo fica armazenado em nuvem com hash criptográfico, atendendo ao prazo legal de guarda da Anvisa sem cadernos manchados.
                  </p>
                </div>
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs">
                  <div className="flex justify-between items-center text-slate-400 border-b border-slate-800 pb-2">
                    <span>LOTE #2610-C1</span>
                    <span className="text-emerald-400 font-bold">✓ APROVADO</span>
                  </div>
                  <div className="text-slate-300 space-y-1">
                    <div>Autoclave: Cristófoli Vitale Class 21L</div>
                    <div>Parâmetros: 134.2°C / 2.15 bar (45 min)</div>
                    <div>Biológico Semanal: Negativo (24h)</div>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-emerald-300 flex items-center justify-between">
                    <span>Prova fotográfica Classe 5 arquivada</span>
                    <span className="text-emerald-400">Guarda 5 anos</span>
                  </div>
                </div>
              </div>
            )}

            {activeTabFeature === 'labels' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Zero Investimento em Hardware
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Rastreabilidade por Paciente sem Impressora Térmica
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Você não precisa gastar R$ 1.500 em impressora industrial. O sistema gera o{' '}
                    <strong>Código Curto</strong> (ex.: <code className="bg-slate-950 text-emerald-300 px-2 py-0.5 rounded font-mono">#2610-P01</code>) para anotar direto no papel grau cirúrgico — e também imprime etiquetas QR Code em folhas Pimaco A4 ou impressoras térmicas.
                  </p>
                </div>
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-4">
                  <div className="inline-block p-4 bg-white rounded-xl shadow-lg">
                    <QrCode className="w-24 h-24 text-slate-950 mx-auto" />
                    <div className="font-mono text-xs font-black text-slate-950 mt-1">#2610-P01</div>
                  </div>
                  <div className="text-xs text-slate-300">
                    Vínculo rápido do kit estéril ao prontuário na cadeira odontológica.
                  </div>
                </div>
              </div>
            )}

            {activeTabFeature === 'equipments' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Parque Tecnológico & Laudos Obrigatórios
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Controle Ativo de Raio-X, Compressores e Validação Térmica
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Centralizamos o vencimento do levantamento radiométrico, teste de fuga do cabeçote, teste hidrostático NR-13 do compressor e qualificação térmica da autoclave — avisando 30 dias antes no WhatsApp para você nunca ser pego de surpresa.
                  </p>
                </div>
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white">Raio-X Periapical 70kV</div>
                      <div className="text-slate-500 text-[10px]">Levantamento Radiométrico + Fuga</div>
                    </div>
                    <span className="text-emerald-400 font-bold">Laudo Válido</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white">Compressor Isento de Óleo</div>
                      <div className="text-slate-500 text-[10px]">Teste Hidrostático NR-13</div>
                    </div>
                    <span className="text-amber-400 font-bold">Alerta 30 dias</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================== */}
        {/* 5. MINI-DIAGNÓSTICO INTERATIVO DE PRONTIDÃO VISA -> WHATSAPP   */}
        {/* ============================================================== */}
        <section id="diagnostico" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-emerald-950/30 space-y-8">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
                <Zap className="w-3.5 h-3.5" />
                <span>Diagnóstico Gratuito em 45 Segundos</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white pt-1">
                Descubra o índice de prontidão da sua clínica para a VISA
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-sm">
                Responda às perguntas abaixo para ver suas pendências na RDC 1002/2025 e gerar seu plano de adequação direto no WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Coluna Esquerda: Perguntas */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Momento da Clínica */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    1. Qual é o momento atual da sua clínica?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {MOMENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDiagMoment(opt.id)}
                        className={`text-left p-3 rounded-xl border text-xs transition cursor-pointer ${
                          diagMoment === opt.id
                            ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="font-bold">{opt.label}</div>
                        <div
                          className={`text-[10px] mt-0.5 ${
                            diagMoment === opt.id ? 'text-emerald-300' : 'text-slate-500'
                          }`}
                        >
                          {opt.tag}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Porte */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    2. Quantos consultórios / cadeiras?
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {SIZE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDiagSize(opt.id)}
                        className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                          diagSize === opt.id
                            ? 'bg-emerald-500/15 border-emerald-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-xs font-bold">{opt.label}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Checklist RDC 1002 */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    3. O que sua clínica já tem pronto hoje?
                  </label>
                  <div className="space-y-2.5">
                    {DIAGNOSTIC_ITEMS.map((item) => {
                      const isYes = diagAnswers[item.id];
                      return (
                        <div
                          key={item.id}
                          className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <div className="text-xs font-semibold text-slate-200 leading-snug">
                              {item.label}
                            </div>
                            <div className="text-[10px] font-mono text-slate-500">{item.lawRef}</div>
                          </div>
                          <div className="flex items-center space-x-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleDiagAnswer(item.id, true)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                                isYes
                                  ? 'bg-emerald-500 text-slate-950'
                                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                              }`}
                            >
                              Sim
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleDiagAnswer(item.id, false)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                                !isYes
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50'
                                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                              }`}
                            >
                              Não / Parcial
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Dados opcionais para personalizar o diagnóstico */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Nome do consultório / clínica (opcional)
                    </label>
                    <input
                      type="text"
                      value={diagClinicName}
                      onChange={(e) => setDiagClinicName(e.target.value)}
                      placeholder="Ex: Odonto Sorriso"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Cidade / UF da VISA (opcional)
                    </label>
                    <input
                      type="text"
                      value={diagCity}
                      onChange={(e) => setDiagCity(e.target.value)}
                      placeholder="Ex: São Paulo / SP"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>
              </div>

              {/* Coluna Direita: Resultado em Tempo Real */}
              <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-5 lg:sticky lg:top-24">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Prontidão Estimada RDC 1002
                    </span>
                    <div
                      className={`text-4xl font-black mt-1 ${
                        diagnosticResult.riskTone === 'emerald'
                          ? 'text-emerald-400'
                          : diagnosticResult.riskTone === 'amber'
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {diagnosticResult.score}%
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold text-right max-w-[165px] border ${
                      diagnosticResult.riskTone === 'emerald'
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        : diagnosticResult.riskTone === 'amber'
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                        : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {diagnosticResult.riskLabel}
                  </div>
                </div>

                {/* Barra de progresso */}
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all duration-300 ${
                      diagnosticResult.riskTone === 'emerald'
                        ? 'bg-emerald-400'
                        : diagnosticResult.riskTone === 'amber'
                        ? 'bg-amber-400'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${Math.max(diagnosticResult.score, 6)}%` }}
                  />
                </div>

                {/* Pendências detectadas */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Pendências detectadas ({diagnosticResult.missingItems.length})
                  </span>
                  {diagnosticResult.missingItems.length === 0 ? (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Excelente base! Podemos revisar seu Dossiê e automatizar a rotina contínua.
                      </span>
                    </div>
                  ) : (
                    <ul className="space-y-2 text-xs text-slate-300">
                      {diagnosticResult.missingItems.map((m) => (
                        <li
                          key={m.id}
                          className="flex items-start space-x-2 bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl"
                        >
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-white">{m.lawRef}:</strong> falta regularizar este item para vistoria.
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Recomendação de plano */}
                <div className="p-4 rounded-2xl bg-emerald-950/35 border border-emerald-500/30 space-y-1.5 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                    Caminho recomendado para seu perfil
                  </span>
                  <div className="font-bold text-white">{diagnosticResult.recommendedSetup}</div>
                  <div className="text-slate-300">+ {diagnosticResult.recommendedMonthly}</div>
                </div>

                {/* CTA WhatsApp com resumo pronto */}
                <a
                  href={diagnosticResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-xl shadow-emerald-500/20 transition transform active:scale-95 flex items-center justify-center space-x-2 text-center"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Receber Plano de Adequação no WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <p className="text-[11px] text-slate-500 text-center">
                  O resumo do seu diagnóstico já vai preenchido na mensagem. Sem compromisso.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 6. CALCULADORA DE ECONOMIA VS CONSULTORIA TRADICIONAL          */}
        {/* ============================================================== */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xl">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                Economia Real na Abertura & Renovação
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-white">
                Quanto você economiza trocando consultoria manual pela OdontoShield?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Além de evitar atrasos no Alvará e autuações que variam de R$ 15.000 a R$ 50.000+, veja a diferença direta no investimento inicial.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-300">Porte da clínica:</span>
                <span className="text-emerald-400 font-bold text-lg">
                  {chairsCount} {chairsCount === 1 ? 'Cadeira' : 'Cadeiras'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                value={chairsCount}
                onChange={(e) => setChairsCount(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>1 cadeira (Solo)</span>
                <span>2 a 4 cadeiras (Clínica Plena)</span>
                <span>5+ cadeiras (Redes)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-center">
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-rose-500/25">
                <div className="text-[11px] text-rose-400 font-bold uppercase">
                  Consultoria Tradicional
                </div>
                <div className="text-2xl font-black text-white mt-1">
                  ~R$ {traditionalConsultingCost.toLocaleString('pt-BR')}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Pasta estática + semanas de espera
                </div>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-2xl border border-emerald-500/40">
                <div className="text-[11px] text-emerald-400 font-bold uppercase">
                  OdontoShield Adequação
                </div>
                <div className="text-2xl font-black text-emerald-400 mt-1">
                  R$ {odontoSetupCost.toLocaleString('pt-BR')}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  + R$ {odontoMonthlyCost}/mês de gestão contínua
                </div>
              </div>

              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/40">
                <div className="text-[11px] text-cyan-300 font-bold uppercase">
                  Economia Imediata
                </div>
                <div className="text-2xl font-black text-white mt-1">
                  R$ {immediateSavings.toLocaleString('pt-BR')}
                </div>
                <div className="text-[11px] text-emerald-200/80 mt-1">
                  Com entrega inicial em até 48h
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 7. OFERTA HÍBRIDA OaaS: ETAPA 1 (SETUP) + ETAPA 2 (CONTÍNUA)   */}
        {/* ============================================================== */}
        <section id="planos" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Investimento Transparente • Modelo Híbrido OaaS
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Primeiro destravamos sua adequação. Depois mantemos tudo blindado.
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Sem letras miúdas: todos os planos já incluem o acesso completo à plataforma OdontoShield.
            </p>
          </div>

          {/* ETAPA 1: ADEQUAÇÃO EXPRESSA (SETUP / CUNHA) */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center">
                  1
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Etapa 1 — Adequação Expressa RDC 1002 & Kit Alvará (Pagamento Único)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Para sair do zero ou corrigir pendências e ter seu Dossiê VISA organizado em até 48h.
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full self-start sm:self-center">
                Entrega Assistida em 48h
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {setupPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition relative ${
                    pkg.highlight
                      ? 'bg-gradient-to-b from-slate-900 to-emerald-950/30 border-2 border-emerald-400 shadow-2xl shadow-emerald-500/15'
                      : 'bg-slate-900/80 border border-slate-800'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                          pkg.highlight
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <Award className="w-5 h-5 text-emerald-400" />
                    </div>

                    <div>
                      <h4 className="text-2xl font-bold text-white">{pkg.name}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{pkg.description}</p>
                    </div>

                    <div className="pt-2 pb-4 border-b border-slate-800">
                      <div className="flex items-baseline space-x-1">
                        <span className="text-sm font-medium text-slate-400">R$</span>
                        <span className="text-4xl font-black text-white">{pkg.price}</span>
                        <span className="text-xs text-emerald-400 font-semibold">único</span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-1">{pkg.installment}</span>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-200 pt-1">
                      {pkg.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-7">
                    <a
                      href={buildWhatsAppUrl(pkg.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 rounded-xl font-extrabold text-xs flex items-center justify-center space-x-2 transition ${
                        pkg.highlight
                          ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-slate-950 shadow-lg shadow-emerald-500/20'
                          : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{pkg.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ETAPA 2: GESTÃO SANITÁRIA CONTÍNUA (RECORRÊNCIA) */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2.5">
                <span className="w-7 h-7 rounded-lg bg-cyan-400 text-slate-950 font-black text-xs flex items-center justify-center">
                  2
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Etapa 2 — Gestão Sanitária Contínua (Acompanhamento Mensal)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Mantenha CME, testes biológicos, POPs e laudos sempre em dia — plataforma inclusa.
                  </p>
                </div>
              </div>

              {/* Toggle Mensal / Anual */}
              <div className="flex items-center space-x-3 text-xs font-semibold">
                <span className={billingPeriod === 'monthly' ? 'text-white' : 'text-slate-400'}>
                  Mensal
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')
                  }
                  className="w-14 h-8 bg-slate-900 border border-slate-700 rounded-full p-1 transition flex items-center cursor-pointer"
                  aria-label="Alternar período de cobrança"
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-emerald-400 shadow-md transform transition ${
                      billingPeriod === 'annual' ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className={billingPeriod === 'annual' ? 'text-emerald-300' : 'text-slate-400'}>
                  Anual{' '}
                  <span className="bg-emerald-950 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full border border-emerald-800 font-bold ml-1">
                    ATÉ 17% OFF
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {recurringPlans.map((plan) => {
                const price =
                  billingPeriod === 'annual' ? plan.priceAnnualMonthly : plan.priceMonthly;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition relative ${
                      plan.popular
                        ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-cyan-400 shadow-2xl shadow-cyan-500/15 lg:scale-[1.03] z-10'
                        : 'bg-slate-900/80 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-[10px] px-3.5 py-1 rounded-full uppercase tracking-wider shadow">
                        {plan.badge}
                      </div>
                    )}

                    <div className="space-y-4">
                      <div>
                        {!plan.popular && (
                          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                            {plan.badge}
                          </span>
                        )}
                        <h4 className="text-xl font-bold text-white">{plan.name}</h4>
                        <p className="text-xs text-slate-400 mt-1 min-h-[34px]">
                          {plan.description}
                        </p>
                      </div>

                      <div className="pt-2 pb-4 border-b border-slate-800">
                        <div className="flex items-baseline flex-wrap gap-1">
                          {plan.customPricePrefix && (
                            <span className="text-xs text-slate-400 mr-0.5">
                              {plan.customPricePrefix}
                            </span>
                          )}
                          <span className="text-sm font-medium text-slate-400">R$</span>
                          <span className="text-4xl font-extrabold text-white">{price}</span>
                          <span className="text-xs text-slate-400 font-medium">
                            {plan.customPriceSuffix || '/mês'}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 block mt-1">
                          {plan.id === 'ENTERPRISE'
                            ? 'Condições especiais por número de unidades'
                            : billingPeriod === 'annual'
                            ? `Plano anual (R$ ${(price * 12).toLocaleString('pt-BR')}/ano)`
                            : 'Cobrança mensal sem fidelidade'}
                        </span>
                      </div>

                      <ul className="space-y-2.5 text-xs text-slate-300 pt-1">
                        {plan.features.map((f, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-7">
                      <a
                        href={buildWhatsAppUrl(plan.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition ${
                          plan.popular
                            ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-slate-950 shadow-lg shadow-cyan-500/20'
                            : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{plan.ctaText}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
              <div className="flex items-center space-x-2.5">
                <BadgeCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  <strong className="text-white">Quer ver o sistema por dentro primeiro?</strong> Você pode explorar o painel de demonstração ou agendar 15 minutos no WhatsApp.
                </span>
              </div>
              <Link
                href="/?onboarding=true"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold whitespace-nowrap transition border border-slate-700"
              >
                Explorar Painel Demo
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 8. FAQ INTERATIVO                                              */}
        {/* ============================================================== */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Tire Suas Dúvidas
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Perguntas Frequentes</h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Transparência total sobre como funciona nossa adequação expressa e a gestão contínua.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between text-sm font-semibold text-white hover:text-emerald-400 transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================== */}
        {/* 9. BANNER FINAL CTA                                            */}
        {/* ============================================================== */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent pointer-events-none" />

            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight relative z-10">
              Destrave seu Alvará Sanitário e pare de perder sono com a RDC 1002/2025.
            </h2>
            <p className="text-emerald-50 max-w-2xl mx-auto text-sm sm:text-base font-medium relative z-10">
              Faça o diagnóstico gratuito em 45 segundos e receba no WhatsApp exatamente o que falta para deixar sua clínica pronta para a vistoria.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a
                href="#diagnostico"
                className="w-full sm:w-auto px-8 py-4 bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm rounded-2xl shadow-xl transition transform active:scale-95 flex items-center justify-center space-x-2"
              >
                <ClipboardCheck className="w-4 h-4 text-emerald-400" />
                <span>FAZER DIAGNÓSTICO DE PRONTIDÃO</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Quero falar com um especialista da OdontoShield sobre a adequação da minha clínica à RDC 1002/2025.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-emerald-50 text-slate-950 font-extrabold text-sm rounded-2xl shadow transition flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Falar Direto no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================== */}
      {/* 10. FOOTER INSTITUCIONAL                                       */}
      {/* ============================================================== */}
      <footer className="bg-slate-950 border-t border-slate-800 text-slate-500 text-xs py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-200 text-sm">OdontoShield</span>
              <span className="text-[10px] text-slate-500">
                | Regularização & Gestão Sanitária Odontológica
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-400">
              <a href="#como-funciona" className="hover:text-emerald-400 transition">
                O que Entregamos
              </a>
              <a href="#diagnostico" className="hover:text-emerald-400 transition">
                Diagnóstico VISA
              </a>
              <a href="#planos" className="hover:text-emerald-400 transition">
                Investimento
              </a>
              <Link href="/rastrear" className="hover:text-emerald-400 transition">
                Portal de Rastreabilidade
              </Link>
              <Link href="/" className="hover:text-emerald-400 transition">
                Área do Cliente
              </Link>
              <a
                href="mailto:contato@odontoshield.com.br"
                className="hover:text-emerald-400 text-emerald-300/90 font-medium transition flex items-center space-x-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>contato@odontoshield.com.br</span>
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-600">
            <div>© 2026 OdontoShield Tecnologias em Saúde Ltda. Todos os direitos reservados.</div>
            <div className="flex flex-wrap items-center gap-3">
              <span>Alinhado às exigências da RDC 1002/2025, RDC 15/2012 e RDC 63/2011 da Anvisa.</span>
              <span>•</span>
              <a href="mailto:contato@odontoshield.com.br" className="text-emerald-400 hover:underline">
                contato@odontoshield.com.br
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante do WhatsApp */}
      <a
        href={diagnosticResult.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-3.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 rounded-full shadow-2xl shadow-emerald-500/40 transition transform hover:scale-105 flex items-center space-x-2 font-extrabold text-xs"
        title="Falar no WhatsApp"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="hidden sm:inline">Falar no WhatsApp</span>
      </a>
    </div>
  );
}
