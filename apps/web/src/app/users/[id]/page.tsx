import { notFound } from "next/navigation";

// A small local example: replace with a real user service when available.
const users = [{ id: "1", name: "Demo User", email: "demo@example.com" }];

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = users.find((item) => item.id === id);
  if (!user) notFound();
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-4 font-bold text-2xl">{user.name}</h1>
      <p>{user.email}</p>
    </main>
  );
}
