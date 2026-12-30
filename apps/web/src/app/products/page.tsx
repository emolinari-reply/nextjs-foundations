import { getProducts } from "@/lib/products";
import Link from "next/link";

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <main className="space-y-4 p-8">
      <h1 className="text-3xl font-bold">Products</h1>
      <p>Example product data; updates require a configured database.</p>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
