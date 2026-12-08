import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './fonts.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'امتياز — الفريمورك',
  description: 'كل عناصر واجهة امتياز في صفحة واحدة: الحالات، المقاسات، ومثال الكود.',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
