import { Suspense } from "react";

// Simulated independent data sources, each with a 200 ms delay.
async function fetchPost(slug: string) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return {
    id: "post-1",
    slug,
    title: "Understanding Parallel Data Fetching",
    content: "This example loads the author and comments at the same time.",
    authorId: "user-1",
    createdAt: new Date("2024-01-15T00:00:00Z"),
  };
}

async function fetchAuthor(authorId: string) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return { id: authorId, name: "Demo Author" };
}

async function fetchComments(_postId: string) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [
    { id: "c1", author: "Reader 1", text: "Great article!" },
    { id: "c2", author: "Reader 2", text: "Very helpful, thanks!" },
  ];
}

async function PostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const start = performance.now();
  const post = await fetchPost(slug);
  const [author, comments] = await Promise.all([
    fetchAuthor(post.authorId),
    fetchComments(post.id),
  ]);
  const duration = Math.round(performance.now() - start);
  console.log(`[post] Loaded in ${duration}ms (parallel)`);

  return (
    <article className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <p className="mt-2 text-gray-600">
          By {author.name} · <time dateTime="2024-01-15">January 15, 2024</time>
        </p>
      </header>
      <p>{post.content}</p>
      <section>
        <h2 className="mb-4 text-xl font-semibold">Comments ({comments.length})</h2>
        <ul className="space-y-3">
          {comments.map((comment) => (
            <li key={comment.id} className="rounded bg-gray-50 p-3">
              <strong>{comment.author}</strong>
              <p>{comment.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <Suspense fallback={<div className="animate-pulse">Loading post...</div>}>
        <PostContent params={params} />
      </Suspense>
    </main>
  );
}
