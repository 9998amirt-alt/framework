import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './fonts-embedded.css';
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
      <body>{children}</body>
    </html>
  );
}
