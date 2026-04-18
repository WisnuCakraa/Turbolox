'use client';

// =============================================
// CSR — Client-Side Rendering
// Server hanya kirim HTML shell + JS bundle.
// Semua data di-fetch dan dirender di browser.
// Ideal untuk konten interaktif seperti Search.
// =============================================

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, X, Loader2 } from 'lucide-react';
import RenderingBadge from '@/components/ui/RenderingBadge';
import RenderingInfoPanel from '@/components/ui/RenderingInfoPanel';
import { products as allProducts, formatPrice, Product } from '@/lib/data/products';
import { useCart } from '@/lib/context/CartContext';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const { addItem } = useCart();

  // Simulasi debounced search (CSR pattern)
  const doSearch = useCallback((q: string) => {
    if (!q.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    setIsLoading(true);
    setHasSearched(true);

    // Simulasi network delay (CSR fetching dari API)
    const timer = setTimeout(() => {
      const filtered = allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.category.toLowerCase().includes(q.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()))
      );
      setResults(filtered);
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cleanup = doSearch(query);
    return cleanup;
  }, [query, doSearch]);

  const popularSearches = ['Sneakers', 'Headphone', 'Jaket', 'Backpack', 'Smartwatch'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-gray-100">Cari Produk</h1>
        <RenderingBadge method="CSR" />
      </div>

      {/* Rendering Info Panel */}
      <RenderingInfoPanel method="CSR" />

      {/* Search Input */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
          ) : (
            <Search className="w-5 h-5 text-gray-500" />
          )}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari produk, kategori, atau tag..."
          id="search-input"
          className="w-full pl-12 pr-12 py-4 rounded-2xl bg-gray-900 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-base transition-colors"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-300"
            aria-label="Hapus pencarian"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* CSR note */}
      <div className="mb-6 px-4 py-2.5 rounded-xl bg-orange-500/5 border border-orange-500/20 text-orange-300 text-sm flex items-center gap-2">
        <span className="font-mono text-xs bg-orange-500/10 px-2 py-0.5 rounded text-orange-400">&apos;use client&apos;</span>
        Pencarian terjadi di browser (CSR) — tidak ada server processing per keystroke.
      </div>

      {/* Popular searches */}
      {!query && (
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-3">Pencarian populer:</p>
          <div className="flex gap-2 flex-wrap">
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1.5 rounded-full bg-gray-800 text-gray-400 text-sm border border-gray-700 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card rounded-2xl p-4 flex gap-4 animate-pulse">
              <div className="w-20 h-20 skeleton rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="skeleton h-4 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
                <div className="skeleton h-4 w-1/4 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {!isLoading && hasSearched && (
        <>
          <p className="text-sm text-gray-500 mb-4">
            {results.length > 0
              ? `Ditemukan ${results.length} produk untuk "${query}"`
              : `Tidak ada produk untuk "${query}"`}
          </p>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {results.map((product) => (
                <div key={product.id} className="glass-card rounded-2xl p-4 flex gap-4 hover:border-gray-600 transition-all hover:-translate-y-0.5">
                  <Link href={`/products/${product.id}`} className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-800 flex-shrink-0">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="80px" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/products/${product.id}`}>
                        <h3 className="font-semibold text-gray-100 hover:text-cyan-400 transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>
                      <span className="text-xs text-cyan-400 font-medium flex-shrink-0">{product.category}</span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-1 mt-0.5">{product.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-gray-100">{formatPrice(product.price)}</span>
                      <button
                        onClick={() => addItem(product)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500 hover:text-white transition-all"
                      >
                        + Keranjang
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <Search className="w-12 h-12 mx-auto mb-4 text-gray-700" />
              <p className="text-lg mb-2">Produk tidak ditemukan</p>
              <p className="text-sm">Coba kata kunci lain</p>
            </div>
          )}
        </>
      )}

      {/* Empty state */}
      {!isLoading && !hasSearched && (
        <div className="text-center py-16 text-gray-600">
          <Search className="w-16 h-16 mx-auto mb-4 text-gray-700" />
          <p className="text-lg text-gray-500">Ketik untuk mulai mencari...</p>
          <p className="text-sm mt-2">Pencarian dilakukan secara real-time di browser (CSR)</p>
        </div>
      )}
    </div>
  );
}
