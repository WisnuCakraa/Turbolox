import Link from 'next/link';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import RenderingBadge from '@/components/ui/RenderingBadge';
import RenderingInfoPanel from '@/components/ui/RenderingInfoPanel';
import { products } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';

// =============================================
// SSG + ISR — Static Generation + Revalidasi
// HTML pre-rendered saat build, direvalidasi
// setiap 1 jam di background (ISR pattern).
// =============================================
export const revalidate = 3600;

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeCategory = params.category || 'all';

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.categorySlug === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-100">Semua Produk</h1>
            <RenderingBadge method="SSG" />
            <RenderingBadge method="ISR" />
          </div>
          <p className="text-gray-500 text-sm">
            Menampilkan {filtered.length} produk
            {activeCategory !== 'all' && ` dalam kategori "${activeCategory}"`}
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <SlidersHorizontal className="w-4 h-4" />
          Filter
        </div>
      </div>

      {/* Rendering Info Panel */}
      <RenderingInfoPanel method="SSG" />

      {/* ISR info note */}
      <div className="mb-8 px-4 py-3 rounded-xl bg-purple-500/5 border border-purple-500/20 text-purple-300 text-sm flex items-center gap-3">
        <span className="text-purple-400 font-mono text-xs bg-purple-500/10 px-2 py-0.5 rounded">
          revalidate = 3600
        </span>
        Halaman ini menggunakan ISR — data di-refresh otomatis setiap 1 jam di background server.
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/products${cat.slug !== 'all' ? `?category=${cat.slug}` : ''}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              activeCategory === cat.slug
                ? 'bg-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-500/20'
                : 'border-gray-700 text-gray-400 hover:border-gray-600 hover:text-gray-100 hover:bg-gray-800/50'
            }`}
          >
            {cat.icon} {cat.name}
          </Link>
        ))}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">Tidak ada produk di kategori ini.</p>
          <Link href="/products" className="text-cyan-400 hover:text-cyan-300 mt-2 inline-block text-sm">
            Lihat semua produk →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
