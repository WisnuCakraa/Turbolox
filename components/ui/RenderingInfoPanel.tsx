import { Server, Globe, Cpu, Info } from 'lucide-react';

type RenderingMethod = 'SSG' | 'SSR' | 'CSR' | 'ISR';

interface RenderingInfoPanelProps {
  method: RenderingMethod;
}

const info: Record<RenderingMethod, {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  desc: string;
  why: string;
  code: string;
  bg: string;
  border: string;
  text: string;
  badge: string;
}> = {
  SSG: {
    title: 'Static Site Generation',
    subtitle: 'SSG — Pre-rendered saat Build Time',
    icon: Globe,
    desc: 'Halaman ini di-render saat proses build dan disimpan sebagai HTML statis. Disajikan langsung dari CDN Vercel tanpa server processing.',
    why: 'Dipilih karena konten bersifat statis dan berubah jarang. Memberikan TTFB dan LCP terbaik dari ketiga metode rendering.',
    code: "export const dynamic = 'force-static'",
    bg: 'bg-green-500/5',
    border: 'border-green-500/20',
    text: 'text-green-400',
    badge: 'bg-green-500/10 text-green-400',
  },
  SSR: {
    title: 'Server-Side Rendering',
    subtitle: 'SSR — Dirender per Request di Server',
    icon: Server,
    desc: 'Halaman ini di-render ulang di server untuk setiap request. Data diambil real-time dari database Supabase sebelum HTML dikirim ke browser.',
    why: 'Dipilih karena data produk (stok, harga) harus real-time dan halaman ini perlu diindeks oleh search engine.',
    code: "export const dynamic = 'force-dynamic'",
    bg: 'bg-blue-500/5',
    border: 'border-blue-500/20',
    text: 'text-blue-400',
    badge: 'bg-blue-500/10 text-blue-400',
  },
  CSR: {
    title: 'Client-Side Rendering',
    subtitle: 'CSR — Dirender di Browser Pengguna',
    icon: Cpu,
    desc: 'Server hanya mengirim HTML shell kosong + JavaScript bundle. Browser yang mengeksekusi JS dan merender konten setelah data di-fetch dari API.',
    why: 'Dipilih karena halaman ini sangat interaktif dan bergantung pada input pengguna secara real-time. SEO bukan prioritas.',
    code: "'use client' // React Client Component",
    bg: 'bg-orange-500/5',
    border: 'border-orange-500/20',
    text: 'text-orange-400',
    badge: 'bg-orange-500/10 text-orange-400',
  },
  ISR: {
    title: 'Incremental Static Regeneration',
    subtitle: 'ISR — SSG + Revalidasi Berkala',
    icon: Globe,
    desc: 'Halaman pre-rendered seperti SSG, namun di-regenerasi secara berkala di background server sesuai interval yang ditentukan.',
    why: 'Menggabungkan performa SSG (dari cache/CDN) dengan data freshness mendekati SSR. Ideal untuk konten yang berubah periodik.',
    code: "export const revalidate = 3600 // revalidate tiap 1 jam",
    bg: 'bg-purple-500/5',
    border: 'border-purple-500/20',
    text: 'text-purple-400',
    badge: 'bg-purple-500/10 text-purple-400',
  },
};

export default function RenderingInfoPanel({ method }: RenderingInfoPanelProps) {
  const c = info[method];
  const Icon = c.icon;

  return (
    <div className={`rounded-2xl border p-5 ${c.bg} ${c.border} mb-8`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${c.badge} shrink-0`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Info className={`w-3.5 h-3.5 ${c.text}`} />
            <span className={`text-xs font-semibold uppercase tracking-wider ${c.text}`}>
              Rendering Method — Skripsi Info
            </span>
          </div>
          <h3 className="font-semibold text-gray-100 mb-1">{c.subtitle}</h3>
          <p className="text-sm text-gray-400 mb-2">{c.desc}</p>
          <p className="text-sm text-gray-300 mb-3">
            <span className="font-medium text-gray-200">Alasan:</span> {c.why}
          </p>
          <code className={`text-xs font-mono px-3 py-1.5 rounded-lg ${c.badge} border ${c.border} block w-fit`}>
            {c.code}
          </code>
        </div>
      </div>
    </div>
  );
}
