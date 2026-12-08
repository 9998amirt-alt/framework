import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './fonts.css';
import './globals.css';
import '@/framework/identities/warm/tokens.css';
import '@/framework/identities/glass/tokens.css';
import '@/framework/identities/neon/tokens.css';
import '@/framework/identities/swiss/tokens.css';

export const metadata: Metadata = {
  title: 'الفريمورك',
  description: 'أربع هويات، مكتبة واحدة: نفس أسماء التوكنات، ونفس أسماء المكوّنات.',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="warm">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400..800&family=Inter:wght@400..700&family=Manrope:wght@400..800&family=JetBrains+Mono:wght@400..700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
