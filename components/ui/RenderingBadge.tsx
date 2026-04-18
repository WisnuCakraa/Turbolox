import { Server, Globe, Cpu, RefreshCw } from 'lucide-react';

type RenderingMethod = 'SSG' | 'SSR' | 'CSR' | 'ISR';

interface RenderingBadgeProps {
  method: RenderingMethod;
  showLabel?: boolean;
}

const config: Record<RenderingMethod, {
  icon: React.ElementType;
  label: string;
  description: string;
  bg: string;
  text: string;
  border: string;
}> = {
  SSG: {
    icon: Globe,
    label: 'SSG',
    description: 'Static Site Generation',
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/30',
  },
  SSR: {
    icon: Server,
    label: 'SSR',
    description: 'Server-Side Rendering',
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/30',
  },
  CSR: {
    icon: Cpu,
    label: 'CSR',
    description: 'Client-Side Rendering',
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/30',
  },
  ISR: {
    icon: RefreshCw,
    label: 'ISR',
    description: 'Incremental Static Regeneration',
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/30',
  },
};

export default function RenderingBadge({ method, showLabel = true }: RenderingBadgeProps) {
  const c = config[method];
  const Icon = c.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}
      title={c.description}
    >
      <Icon className="w-3 h-3" />
      {showLabel && c.label}
    </span>
  );
}
