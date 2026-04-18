import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Star, Package, RefreshCw, ShieldCheck } from 'lucide-react';
import RenderingBadge from '@/components/ui/RenderingBadge';
import RenderingInfoPanel from '@/components/ui/RenderingInfoPanel';
import AddToCartButton from '@/components/ui/AddToCartButton';
import { getProductById, products, formatPrice } from '@/lib/data/products';

// =============================================
// SSR — Server-Side Rendering (force-dynamic)
// Dirender ulang di server setiap request.
// Simulasi stok real-time berubah tiap refresh.
// =============================================
export const dynamic = 'force-dynamic';

// Pre-generate beberapa halaman populer (opsional di SSR)
export async function generateStaticParams() {
  return products.slice(0, 5).map((p) => ({ id: p.id }));
}

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  // Simulasi data real-time: stok berfluktuasi (SSR demo)
  const realtimeStock = Math.max(
    0,
    // eslint-disable-next-line react-hooks/purity
    product.stock + Math.floor((Date.now() % 10) - 5)
  );
  const renderTime = new Date().toLocaleTimeString('id-ID');
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gray-300 transition-colors">Produk</Link>
        <span>/</span>
        <span className="text-gray-300 truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* Rendering Info Panel */}
      <RenderingInfoPanel method="SSR" />

      {/* SSR Timestamp — bukti SSR */}
      <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/5 border border-blue-500/20">
        <RefreshCw className="w-4 h-4 text-blue-400 shrink-0" />
        <p className="text-sm text-blue-300">
          <span className="font-semibold">SSR Proof:</span> Halaman ini di-render oleh server pada{' '}
          <span className="font-mono text-blue-200">{renderTime}</span>. 
          Refresh halaman → timestamp berubah (berbeda dari SSG).
        </p>
      </div>

      {/* Product Detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <div className="relative">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-900">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {discount && (
              <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{discount}%
              </div>
            )}
          </div>

          {/* Image thumbnails placeholder */}
          <div className="flex gap-2 mt-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-900 ring-2 ring-transparent hover:ring-cyan-500 cursor-pointer transition-all">
                <Image src={product.image} alt={`${product.name} view ${i}`} fill className="object-cover opacity-70 hover:opacity-100 transition-opacity" sizes="80px" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-cyan-400 font-medium uppercase tracking-wider">
              {product.category}
            </span>
            <span className="text-gray-700">•</span>
            <RenderingBadge method="SSR" />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-100 mb-4 leading-snug">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-400 text-sm">
              {product.rating} ({product.reviewCount} ulasan)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-extrabold text-gray-100">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Real-time stock indicator */}
          <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl mb-6 text-sm font-medium border ${
            realtimeStock > 20
              ? 'bg-green-500/10 text-green-400 border-green-500/20'
              : realtimeStock > 5
              ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
              : 'bg-red-500/10 text-red-400 border-red-500/20'
          }`}>
            <Package className="w-4 h-4" />
            <span>
              Stok real-time (SSR): <strong>{realtimeStock} unit</strong> tersedia
            </span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Deskripsi</h3>
            <p className="text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap mb-6">
            {product.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-gray-800 text-gray-400 text-xs border border-gray-700">
                #{tag}
              </span>
            ))}
          </div>

          {/* Security badges */}
          <div className="flex gap-3 mb-8">
            {[
              { icon: ShieldCheck, text: 'Garansi Resmi' },
              { icon: RefreshCw, text: 'Easy Return 7 Hari' },
              { icon: Package, text: 'Original 100%' },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-1.5 text-xs text-gray-500">
                <b.icon className="w-3.5 h-3.5 text-gray-600" />
                {b.text}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <AddToCartButton product={product} />
            <Link
              href="/cart"
              className="px-5 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-gray-100 hover:border-gray-600 hover:bg-gray-800/50 font-medium text-sm transition-all"
            >
              Lihat Keranjang
            </Link>
          </div>
        </div>
      </div>

      {/* Back button */}
      <div className="mt-12">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-100 text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke daftar produk
        </Link>
      </div>
    </div>
  );
}
