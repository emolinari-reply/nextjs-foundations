import { fetchPosts } from '@repo/api/blog';
import Link from 'next/link';
import { Suspense } from 'react';
import { FilterControls } from './filter-controls';

type Props = { searchParams: Promise<{ category?: string; sort?: string; page?: string }> };
const PAGE_SIZE = 5;

export default async function BlogListingPage({ searchParams }: Props) {
  const { category, sort, page } = await searchParams;
  const allPosts = await fetchPosts(50);
  const categories = [...new Set(allPosts.map((post) => post.category))].sort();
  const filtered = category ? allPosts.filter((post) => post.category === category) : allPosts;
  const posts = sort === 'title' ? [...filtered].sort((a, b) => a.title.localeCompare(b.title)) : filtered;
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const requestedPage = Number(page ?? 1);
  const currentPage = Number.isInteger(requestedPage) ? Math.min(pageCount, Math.max(1, requestedPage)) : 1;
  const visiblePosts = posts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function pageHref(nextPage: number) {
    const query = new URLSearchParams();
    if (category) query.set('category', category);
    if (sort) query.set('sort', sort);
    query.set('page', String(nextPage));
    return `/?${query.toString()}`;
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Blog Posts</h1>
      <Suspense fallback={<div className="h-10 animate-pulse bg-gray-100" />}>
        <FilterControls categories={categories} currentCategory={category} currentSort={sort} />
      </Suspense>
      {visiblePosts.length === 0 && <p className="mt-6">No posts in this category.</p>}
      <ul className="mt-6 space-y-4">
        {visiblePosts.map((post) => (
          <li key={post.id}>
            <Link href={`/${post.slug}`} className="block rounded-lg border p-4 hover:bg-gray-50">
              <h2 className="font-semibold">{post.title}</h2>
              <span className="text-sm text-gray-500">{post.category}</span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Pagination" className="mt-4 flex gap-4 text-sm">
        {currentPage > 1 && <Link href={pageHref(currentPage - 1)}>Previous</Link>}
        <span>Page {currentPage} of {pageCount}</span>
        {currentPage < pageCount && <Link href={pageHref(currentPage + 1)}>Next</Link>}
      </nav>
    </main>
  );
}
