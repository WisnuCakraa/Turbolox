'use client';

// =============================================
// CSR — Client-Side Rendering
// Keranjang belanja dikelola sepenuhnya di
// client (localStorage + React Context).
// Data bersifat personal, tidak butuh SEO.
// =============================================

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Minus, Plus, Trash2, ArrowLeft, ShoppingBag, Cpu } from 'lucide-react';
import RenderingBadge from '@/components/ui/RenderingBadge';
import RenderingInfoPanel from '@/components/ui/RenderingInfoPanel';
import { useCart } from '@/lib/context/CartContext';
import { formatPrice } from '@/lib/data/products';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-3xl font-bold text-gray-100">Keranjang Belanja</h1>
          <RenderingBadge method="CSR" />
        </div>
        <RenderingInfoPanel method="CSR" />

        {/* Empty cart */}
        <div className="text-center py-20">
          <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-300 mb-2">Keranjang Kosong</h2>
          <p className="text-gray-500 mb-8">Data keranjang disimpan di localStorage (CSR pattern)</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            Mulai Belanja
          </Link>
        </div>
      </div>
    );
  }

  const shippingFee = totalPrice >= 200000 ? 0 : 15000;
  const grandTotal = totalPrice + shippingFee;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-gray-100">Keranjang Belanja</h1>
          <RenderingBadge method="CSR" />
          <span className="text-gray-500 text-sm">({totalItems} item)</span>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1.5 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Kosongkan
        </button>
      </div>

      {/* Rendering Info Panel */}
      <RenderingInfoPanel method="CSR" />

      {/* localStorage note */}
      <div className="mb-8 flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-500/5 border border-orange-500/20 text-orange-300 text-sm">
        <Cpu className="w-4 h-4 text-orange-400 flex-shrink-0" />
        <p>
          <span className="font-semibold">CSR Proof:</span> Data keranjang disimpan di{' '}
          <span className="font-mono text-xs bg-orange-500/10 px-1.5 py-0.5 rounded">localStorage</span>.
          Refresh halaman → data tetap ada. Tidak ada server request untuk membaca keranjang.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="glass-card rounded-2xl p-4 flex gap-4 hover:border-gray-600 transition-all"
            >
              {/* Image */}
              <Link href={`/products/${product.id}`} className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-800 flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </Link>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-gray-100 hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                      {product.name}
                    </h3>
                  </Link>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-gray-600 hover:text-red-400 transition-colors flex-shrink-0"
                    aria-label="Hapus item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-cyan-400 font-medium mt-0.5">{product.category}</p>

                <div className="flex items-center justify-between mt-3">
                  {/* Quantity */}
                  <div className="flex items-center gap-1 bg-gray-800 rounded-xl">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-100 hover:bg-gray-700 rounded-lg transition-all"
                      aria-label="Kurangi"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-gray-100">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-100 hover:bg-gray-700 rounded-lg transition-all disabled:opacity-40"
                      aria-label="Tambah"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <p className="font-bold text-gray-100">{formatPrice(product.price * quantity)}</p>
                    <p className="text-xs text-gray-500">{formatPrice(product.price)} / pcs</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-2xl p-6 sticky top-20">
            <h2 className="text-lg font-bold text-gray-100 mb-5">Ringkasan Pesanan</h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotal ({totalItems} item)</span>
                <span className="text-gray-200">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Ongkir</span>
                <span className={shippingFee === 0 ? 'text-green-400 font-medium' : 'text-gray-200'}>
                  {shippingFee === 0 ? 'GRATIS' : formatPrice(shippingFee)}
                </span>
              </div>
              {shippingFee === 0 && (
                <p className="text-xs text-green-500 text-right">Belanja min. Rp200k</p>
              )}
              <div className="border-t border-gray-700 pt-3 flex justify-between">
                <span className="font-semibold text-gray-200">Total</span>
                <span className="text-xl font-extrabold text-gray-100">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all hover:shadow-lg hover:shadow-cyan-500/25 mb-3"
            >
              Checkout Sekarang
            </button>
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-gray-100 hover:border-gray-600 text-sm font-medium transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Lanjut Belanja
            </Link>

            <p className="text-xs text-gray-600 text-center mt-4">
              Data disimpan di browser (localStorage) — CSR
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
