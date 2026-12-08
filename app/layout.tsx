import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './globals.css';

export const metadata: Metadata = {
  title: 'الفريمورك',
  description: 'أربع هويات، مكتبة واحدة: نفس أسماء التوكنات، ونفس أسماء المكوّنات.',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
