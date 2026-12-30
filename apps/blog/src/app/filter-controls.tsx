'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type Props = { categories: string[]; currentCategory?: string; currentSort?: string };

export function FilterControls({ categories, currentCategory, currentSort }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateFilter(name: string, value: string) {
    const query = new URLSearchParams(searchParams.toString());
    if (value) query.set(name, value);
    else query.delete(name);
    query.delete('page');
    const suffix = query.toString();
    router.push(suffix ? `${pathname}?${suffix}` : pathname);
  }

  return (
    <div className="flex flex-wrap gap-4">
      <label>
        Category{' '}
        <select value={currentCategory ?? ''} onChange={(event) => updateFilter('category', event.target.value)} className="rounded border px-3 py-1 text-sm">
          <option value="">All</option>
          {categories.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
      </label>
      <label>
        Sort{' '}
        <select value={currentSort ?? ''} onChange={(event) => updateFilter('sort', event.target.value)} className="rounded border px-3 py-1 text-sm">
          <option value="">Default order</option>
          <option value="title">Sort by title</option>
        </select>
      </label>
      {(currentCategory || currentSort) && <button type="button" onClick={() => router.push(pathname)} className="text-sm text-red-600">Clear filters</button>}
    </div>
  );
}
