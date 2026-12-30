"use client";

import Link from "next/link";

export default function ErrorDemoBoundary({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="mx-auto max-w-2xl rounded border border-red-200 p-8">
      <h2 className="mb-2 text-xl font-bold">The demo encountered an error</h2>
      <p className="mb-4">This is the error boundary for the error-demo route.</p>
      <div className="flex gap-4">
        <button type="button" onClick={retry} className="rounded bg-red-600 px-4 py-2 text-white">Try again</button>
        <Link href="/error-demo" className="rounded border px-4 py-2">Load normally</Link>
      </div>
    </div>
  );
}
