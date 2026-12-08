import Link from 'next/link';

import { IDENTITIES } from '@/app/_gallery/identities.ts';

export default function Home() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-3xl content-start gap-6 bg-desk px-6 py-12">
      <header className="grid gap-2">
        <h1 className="font-title text-display">الفريمورك</h1>
        <p className="text-caption text-ink-muted">
          كل هوية مكتبتها الكاملة: نفس أسماء التوكنات، ونفس أسماء المكوّنات، وتصميم مختلف.
        </p>
      </header>
      <ul className="grid gap-4">
        {Object.values(IDENTITIES).map((identity) => (
          <li key={identity.slug}>
            <Link
              href={`/framework/${identity.slug}`}
              className="card-raised flex items-center justify-between gap-4 p-6"
            >
              <span className="grid gap-1">
                <span className="font-title text-subheading">{identity.name}</span>
                <span className="text-caption text-ink-muted">{identity.summary}</span>
              </span>
              <span className="num rounded-pill bg-surface px-3 py-1 text-caption text-ink-muted">
                {identity.count} عنصر
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
