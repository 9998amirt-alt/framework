import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '@/packages/css/tokens/warm.css';
import '@/packages/css/tokens/glass.css';
import '@/packages/css/tokens/neon.css';
import '@/packages/css/tokens/swiss.css';
import '@/packages/css/fonts.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'الفريمورك',
  description: 'أربع هويات، مكتبة واحدة: نفس أسماء التوكنات، ونفس أسماء المكوّنات.',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="warm">
      <body>{children}</body>
    </html>
  );
}
