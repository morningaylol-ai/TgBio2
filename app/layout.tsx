import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BEL MONARH — premium developer bio',
  description:
    'Разработка сайтов, приложений, софтов, Telegram-ботов, парсеров и API-интеграций. Дерзкий премиальный bio-site для @bel_monarh.',
  openGraph: {
    title: 'BEL MONARH',
    description:
      'Сайты, приложения, софты, TG-боты, парсеры, API — в премиальном стиле.',
    type: 'website',
  },
  metadataBase: new URL('https://bel-monarh.vercel.app'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
