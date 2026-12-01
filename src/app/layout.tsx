import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://odontoshield.com.br";
const SITE_NAME = "OdontoShield";
const DEFAULT_TITLE =
  "OdontoShield | Compliance, Biossegurança e RDC 1002/2025 para Clínicas Odontológicas";
const DEFAULT_DESCRIPTION =
  "Adequação completa à Anvisa RDC 1002/2025 e RDC 15/2012 para consultórios e clínicas odontológicas: 8 POPs personalizados, Livro Digital de Autoclave (CME) com guarda de 5 anos, rastreabilidade sem impressora térmica e Dossiê Fiscal VISA em 1 clique.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | OdontoShield",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "OdontoShield",
    "RDC 1002/2025",
    "RDC 15/2012",
    "biossegurança odontológica",
    "compliance odontológico",
    "Vigilância Sanitária odontologia",
    "alvará sanitário consultório odontológico",
    "POPs odontologia",
    "8 POPs obrigatórios Anvisa",
    "livro digital autoclave",
    "controle de esterilização CME",
    "rastreabilidade instrumental odontológico",
    "teste biológico autoclave",
    "dossiê sanitário VISA",
    "laudo radiométrico raio-x odontológico",
    "teste hidrostático compressor NR-13",
    "software biossegurança clínica odontológica",
  ],
  authors: [{ name: "OdontoShield", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Healthcare Software",
  alternates: {
    canonical: `${SITE_URL}/lp`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE_URL}/lp`,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OdontoShield — Biossegurança e Compliance RDC 1002/2025 para Clínicas Odontológicas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo-dark.jpg`,
      },
      email: "contato@odontoshield.com.br",
      sameAs: [
        "https://www.instagram.com/odonto_shield",
        "https://www.tiktok.com/@odontoshield",
      ],
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "contato@odontoshield.com.br",
        availableLanguage: ["Portuguese"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "OdontoShield",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Dental Compliance & Biosafety Software",
      operatingSystem: "Web, iOS, Android",
      inLanguage: "pt-BR",
      url: `${SITE_URL}/lp`,
      image: `${SITE_URL}/og-image.jpg`,
      description: DEFAULT_DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      featureList: [
        "Dossiê Sanitário VISA consolidado em PDF em 1 clique",
        "8 POPs obrigatórios da RDC 1002/2025 personalizados com assinatura digital SHA-256",
        "Livro Digital de Autoclave e CME com guarda fotográfica de 5 anos",
        "Rastreabilidade de kits estéreis por Código Curto e QR Code sem impressora térmica",
        "Alertas no WhatsApp para teste biológico semanal, Raio-X e laudo NR-13",
      ],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "BRL",
        lowPrice: "247",
        highPrice: "2490",
        offerCount: "5",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
