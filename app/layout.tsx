import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Context Trainer - AI Context Management Simulator',
  description:
    'Interactive training simulator for teaching AI context management concepts to non-technical professionals.',
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale} className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
