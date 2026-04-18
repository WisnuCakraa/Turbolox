import Link from 'next/link';
import { Zap, Github, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">NexShop</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Demo aplikasi e-commerce berbasis Next.js 14 App Router untuk penelitian 
              perbandingan teknik rendering SSR, SSG, dan CSR.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-500 hover:text-gray-100 hover:bg-gray-800 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-500 hover:text-gray-100 hover:bg-gray-800 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-500 hover:text-gray-100 hover:bg-gray-800 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Halaman</h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Homepage (SSG)' },
                { href: '/products', label: 'Produk (SSG+ISR)' },
                { href: '/search', label: 'Pencarian (CSR)' },
                { href: '/cart', label: 'Keranjang (CSR)' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Penelitian */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Penelitian</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Next.js 14 App Router</li>
              <li>Core Web Vitals</li>
              <li>System Usability Scale</li>
              <li>Supabase PostgreSQL</li>
              <li>Google Lighthouse</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2025 NexShop. Dibuat untuk keperluan penelitian skripsi.
          </p>
          <div className="flex gap-2 text-xs">
            <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">SSG</span>
            <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">SSR</span>
            <span className="px-2 py-1 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">CSR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
