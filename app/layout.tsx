import type { Metadata } from 'next';
import { Lora, Work_Sans } from 'next/font/google';
import './globals.css';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-work-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Terres du Mali — Voyages & Loisirs sur mesure au Mali',
  description:
    'Circuits accompagnés en petit groupe, croisières sur le fleuve Niger et séjours sur mesure au départ de Bamako.',
  openGraph: {
    title: 'Terres du Mali — Voyages & Loisirs sur mesure au Mali',
    description:
      'Circuits accompagnés en petit groupe, croisières sur le fleuve Niger et séjours sur mesure au départ de Bamako.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terres du Mali — Voyages & Loisirs sur mesure au Mali',
    description:
      'Circuits accompagnés en petit groupe, croisières sur le fleuve Niger et séjours sur mesure au départ de Bamako.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${lora.variable} ${workSans.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body min-h-screen antialiased selection:bg-light-primary selection:text-light-on-primary"
      >
        {children}
      </body>
    </html>
  );
}
