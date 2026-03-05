// src/components/SubjectCard.tsx
import Link from 'next/link';
import { Subject } from '@/types';
import { BookOpen, Layers, Database, Cpu, Brain, Network, Code2, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, any> = {
  'data-structure': Layers,
  'database': Database,
  'os': Cpu,
  'ai': Brain,
  'compiler': Code2,
  'parallel': Globe,
  'network': Network,
  'default': BookOpen
};

// Subtle gradient backgrounds for icons
const gradientMap: Record<string, string> = {
  'data-structure': 'from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-blue-400',
  'database': 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400',
  'os': 'from-orange-500/10 to-amber-500/10 text-orange-600 dark:text-orange-400',
  'ai': 'from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-purple-400',
  'compiler': 'from-rose-500/10 to-red-500/10 text-rose-600 dark:text-rose-400',
};

export function SubjectCard({ subject }: { subject: Subject }) {
  const Icon = iconMap[subject.id] || iconMap.default;
  const gradientClass = gradientMap[subject.id] || 'from-indigo-500/10 to-violet-500/10 text-indigo-600 dark:text-indigo-400';

  return (
    <Link 
      href={`/${subject.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/50 bg-white/50 backdrop-blur-sm p-6 transition-all duration-500 hover:-translate-y-1 hover:border-indigo-500/20 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 dark:border-slate-800/50 dark:bg-slate-900/20 dark:hover:bg-slate-900/40"
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:opacity-0", gradientClass.replace('text-', 'from-').replace('dark:text-', '').split(' ')[0] + '/5')} />
      
      <div className="relative z-10 flex items-start justify-between">
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-indigo-500/10", gradientClass)}>
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
        <span className={cn(
          "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase ring-1 ring-inset",
          subject.topics.length > 0 
            ? "bg-indigo-50 text-indigo-600 ring-indigo-500/20 dark:bg-indigo-400/10 dark:text-indigo-400 dark:ring-indigo-400/20"
            : "bg-slate-50 text-slate-500 ring-slate-500/20 dark:bg-slate-400/10 dark:text-slate-400 dark:ring-slate-400/20"
        )}>
          {subject.topics.length} TOPICS
        </span>
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="text-xl font-bold tracking-tight text-slate-800 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
          {subject.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {subject.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-indigo-600 opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 dark:text-indigo-400">
        Start Learning
      </div>
    </Link>
  );
}
