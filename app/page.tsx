import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck, HeadphonesIcon } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import RenderingBadge from '@/components/ui/RenderingBadge';
import RenderingInfoPanel from '@/components/ui/RenderingInfoPanel';
import { getFeaturedProducts } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';

// =============================================
// SSG — Static Site Generation
// HTML di-generate saat build time, disajikan
// dari CDN. TTFB dan LCP terbaik dari 3 metode.
// =============================================
export const dynamic = 'force-static';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const displayCategories = categories.filter((c) => c.slug !== 'all');

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              Next.js 14 App Router — Skripsi Demo
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Belanja Cerdas,{' '}
              <span className="gradient-text">Performa Optimal</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
              Demo e-commerce modern dengan perbandingan teknik rendering{' '}
              <span className="text-green-400 font-semibold">SSG</span>,{' '}
              <span className="text-blue-400 font-semibold">SSR</span>, dan{' '}
              <span className="text-orange-400 font-semibold">CSR</span> pada Next.js 14.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/25"
              >
                Lihat Semua Produk
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-gray-100 hover:border-gray-600 hover:bg-gray-800/50 font-medium transition-all duration-200"
              >
                Cari Produk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Rendering Info Panel */}
        <RenderingInfoPanel method="SSG" />

        {/* Rendering method header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex-1 h-px bg-gray-800" />
          <RenderingBadge method="SSG" />
          <span className="text-sm text-gray-500">Halaman ini = SSG</span>
          <div className="flex-1 h-px bg-gray-800" />
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { icon: Truck, title: 'Gratis Ongkir', desc: 'Pembelian > Rp200k' },
            { icon: Shield, title: 'Belanja Aman', desc: 'SSL & payment secure' },
            { icon: Zap, title: 'Pengiriman Cepat', desc: 'Same day delivery' },
            { icon: HeadphonesIcon, title: 'CS 24/7', desc: 'Siap membantu kapanpun' },
          ].map((feature) => (
            <div key={feature.title} className="glass-card rounded-xl p-4 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-cyan-500/10 text-cyan-400 mb-3">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-gray-200 mb-1">{feature.title}</h3>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Categories */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-100">Kategori</h2>
            <Link href="/products" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1">
              Lihat semua <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {displayCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all duration-200 group"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-sm font-medium text-gray-300 group-hover:text-cyan-400 transition-colors">
                  {cat.name}
                </span>
                <span className="text-xs text-gray-600">{cat.count} produk</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-100">Produk Unggulan</h2>
              <p className="text-gray-500 text-sm mt-1">Pilihan terbaik untuk kamu</p>
            </div>
            <Link href="/products" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1">
              Lihat semua <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="mt-16 relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500/20 via-purple-500/10 to-cyan-500/5 border border-cyan-500/20 p-8 md:p-12 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 pointer-events-none" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 relative">
            Jelajahi Ribuan Produk
          </h2>
          <p className="text-gray-400 mb-6 relative">
            Temukan produk impianmu dengan harga terbaik
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all duration-200 relative hover:shadow-lg hover:shadow-cyan-500/25"
          >
            Mulai Belanja <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
