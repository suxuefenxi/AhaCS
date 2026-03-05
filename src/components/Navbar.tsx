import Link from 'next/link';
import { Search } from './Search';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur-xl dark:border-slate-800/60 dark:bg-black/70">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold font-mono text-sm shadow-indigo-500/20 shadow-lg">
            CV
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-sans hidden sm:inline-block">
            CS Visualization
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
           <Search />
        </div>
      </div>
    </nav>
  );
}
