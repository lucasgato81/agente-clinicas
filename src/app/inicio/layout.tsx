import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://odontoshield.com.br/lp',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function InicioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
