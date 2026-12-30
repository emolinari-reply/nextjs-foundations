import Link from "next/link";

export default async function DocsPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-8">
      <h1 className="text-3xl font-bold">Documentation</h1>
      <p>Path: {slug.join(" / ")}</p>
      <Link href="/" className="text-blue-600 underline">Home</Link>
    </main>
  );
}
