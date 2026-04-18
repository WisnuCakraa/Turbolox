'use client';

import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/lib/data/products';
import { useCart } from '@/lib/context/CartContext';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={product.stock === 0}
      className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
        added
          ? 'bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/25'
          : product.stock === 0
          ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
          : 'bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40'
      }`}
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          Ditambahkan!
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
        </>
      )}
    </button>
  );
}
