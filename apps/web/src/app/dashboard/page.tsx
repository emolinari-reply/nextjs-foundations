import { fetchPosts, fetchStats, fetchUser } from "../data-demo/data";

async function fetchDashboardData() {
  const results = await Promise.allSettled([
    fetchUser(),
    fetchPosts(),
    fetchStats(),
  ]);
 
  // Extract successful results, provide fallbacks for failures
  const user = results[0].status === "fulfilled"
    ? results[0].value
    : { name: "Guest", email: "" };
 
  const posts = results[1].status === "fulfilled"
    ? results[1].value
    : [];
 
  const stats = results[2].status === "fulfilled"
    ? results[2].value
    : { views: 0, likes: 0 };
 
  // Log failures for monitoring (add biome-ignore if using console.log)
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      // biome-ignore lint/suspicious/noConsole: monitoring
      console.error(`Fetch ${index} failed:`, result.reason);
    }
  });
 
  return { user, posts, stats };
}
export default async function DashboardPage() {
  const { user, posts, stats } = await fetchDashboardData();
  return (
    <main className="space-y-4 p-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p>Welcome, {user.name}.</p>
      <p>Views: {stats.views} · Likes: {stats.likes}</p>
      <h2 className="text-xl font-semibold">Posts</h2>
      <ul>{posts.map((post) => <li key={post.id}>{post.title}</li>)}</ul>
    </main>
  );
}