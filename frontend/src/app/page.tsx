import Link from 'next/link';
export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-mono text-sm tracking-widest text-lime-300">
        MATCH CENTRE
      </p>
      <h1 className="my-6 text-5xl font-bold tracking-tight sm:text-7xl">
        Krikbuzz Live
      </h1>
      <Link
        className="inline-flex rounded-full bg-lime-300 px-6 py-3 font-bold text-teal-950"
        href="/matches/demo"
      >
        Open demo match →
      </Link>
    </main>
  );
}
