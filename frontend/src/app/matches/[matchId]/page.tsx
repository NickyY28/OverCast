import Link from 'next/link';
import { EmptyState } from '@/components/common/EmptyState';
export default async function MatchPage({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <Link href="/" className="text-lime-300 underline">
        ← Krikbuzz Live
      </Link>
      <h1 className="mt-8 text-4xl font-bold">Match · {matchId}</h1>
      <EmptyState message="The live feed is not connected yet." />
    </main>
  );
}
