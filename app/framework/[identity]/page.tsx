import { notFound } from 'next/navigation';

import '@/framework/identities/paper/tokens.css';
import { IDENTITIES, type IdentitySlug } from '@/framework/identities.ts';

export function generateStaticParams() {
  return Object.keys(IDENTITIES).map((identity) => ({ identity }));
}

export default async function IdentityPage({
  params,
}: {
  readonly params: Promise<{ identity: string }>;
}) {
  const { identity } = await params;
  const entry = IDENTITIES[identity as IdentitySlug];

  if (entry === undefined) {
    notFound();
  }

  return (
    <div data-identity={entry.slug}>
      <entry.Showcase />
    </div>
  );
}
