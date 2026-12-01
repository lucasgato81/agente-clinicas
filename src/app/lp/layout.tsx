import type { Metadata } from 'next';

const SITE_URL = 'https://odontoshield.com.br';

export const metadata: Metadata = {
  title: 'Dossiê VISA, 8 POPs e Gestão RDC 1002/2025 para Clínicas Odontológicas',
  description:
    'Regularize seu consultório odontológico para a Anvisa RDC 1002/2025 e RDC 15/2012 em até 48h: 8 POPs personalizados, Livro Digital de Autoclave (CME), rastreabilidade de kits estéreis e Dossiê Sanitário VISA pronto para vistoria.',
  alternates: {
    canonical: `${SITE_URL}/lp`,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: `${SITE_URL}/lp`,
    siteName: 'OdontoShield',
    title: 'OdontoShield | Dossiê VISA e Rotina RDC 1002/2025 Prontos em 48h',
    description:
      'Faça o Diagnóstico Gratuito de Prontidão VISA. Estruturamos os 8 POPs, Livro Digital de Autoclave (CME), rastreabilidade e Dossiê Sanitário do seu consultório.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'OdontoShield — Regularização e Biossegurança RDC 1002/2025 para Dentistas',
      },
    ],
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Qual a diferença entre a OdontoShield (OaaS) e uma consultoria sanitária tradicional?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Consultorias tradicionais costumam cobrar de R$ 4.000 a R$ 8.000 por visitas pontuais e entregam uma pasta física estática que fica desatualizada na semana seguinte. Na OdontoShield, combinamos operação assistida com nossa plataforma digital: estruturamos seus 8 POPs, equipamentos e Dossiê VISA em até 48h por uma fração do custo e mantemos sua rotina monitorada mês a mês pelo WhatsApp.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vocês garantem 100% de aprovação do Alvará na Vigilância Sanitária?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A concessão do Alvará Sanitário depende sempre da análise da Vigilância Sanitária municipal e das condições físicas e estruturais do imóvel. A OdontoShield entrega organização completa, rastreabilidade, POPs homologados, registro pericial de CME e prontidão documental alinhados à RDC 1002/2025 e RDC 15/2012, eliminando as falhas de documentação que mais geram pendências e atrasos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Minha ASB tem pouca afinidade com tecnologia. Ela vai precisar aprender um software complexo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. A equipe OdontoShield faz toda a configuração inicial da clínica, cadastra kits e equipamentos e entrega o fluxo reduzido a poucos toques no celular, com lembretes guiados no WhatsApp e vídeos curtos de 60 segundos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Já uso Simples Dental, Clinicorp ou Dental Office. Por que preciso da OdontoShield?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Softwares de gestão tradicionais resolvem recepção, agenda, financeiro e odontograma. Eles não descem até a sala de esterilização, não guardam prova fotográfica da fita Classe 5 e do teste biológico por 5 anos, nem estruturam POPs, laudos NR-13 e Dossiê VISA. A OdontoShield complementa seu ERP cuidando exclusivamente da blindagem sanitária.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso comprar uma impressora térmica cara para fazer a rastreabilidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. O sistema de Código Curto inteligente (ex: #2610-P01) pode ser anotado com caneta permanente direto no papel grau cirúrgico em segundos. Se a clínica já tiver impressora térmica ou quiser usar folhas Pimaco A4 comuns, o sistema também gera etiquetas com QR Code prontas.',
      },
    },
    {
      '@type': 'Question',
      name: 'O fiscal da Vigilância Sanitária aceita o Dossiê e o livro de autoclave digitais?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. A RDC 1002/2025 e a RDC 15/2012 autorizam registros informatizados desde que garantam rastreabilidade, integridade e guarda pelo prazo mínimo legal de 5 anos. O Dossiê consolidado em PDF com ordem cronológica, fotos legíveis e assinaturas digitais agiliza a conferência durante a vistoria.',
      },
    },
  ],
};

export default function LandingPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}
