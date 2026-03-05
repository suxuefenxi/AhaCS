'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { SearchIcon, Loader2 } from 'lucide-react';
import { searchTopics } from '@/lib/data';
import { Subject, Topic } from '@/types';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ subject: Subject, topic: Topic }[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.trim()) {
        setLoading(true);
        try {
          const res = await searchTopics(query);
          setResults(res);
          setIsOpen(true);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="relative w-full max-w-sm" ref={searchRef}>
      <div className={cn(
        "relative flex items-center transition-all duration-300 ease-in-out rounded-full",
        isFocused ? "shadow-[0_0_0_2px_rgba(99,102,241,0.2)] scale-[1.02]" : "shadow-sm"
      )}>
        <SearchIcon className={cn(
           "absolute left-3.5 h-4 w-4 transition-colors z-10",
           isFocused ? "text-indigo-500" : "text-slate-400"
        )} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            setIsFocused(true);
            if (query) setIsOpen(true);
          }}
          placeholder="Search topics..."
          className="h-10 w-full rounded-full border border-slate-200 bg-white/50 pl-10 pr-10 text-sm outline-none backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-indigo-500/50 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:focus:border-indigo-500/50"
        />
        {loading && (
          <Loader2 className="absolute right-3.5 h-4 w-4 animate-spin text-slate-400" />
        )}
      </div>
      
      {isOpen && (results.length > 0 || query) && (
        <div className="absolute top-full left-0 right-0 mt-3 overflow-hidden rounded-2xl border border-slate-200/60 bg-white/90 p-1.5 shadow-xl backdrop-blur-xl animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 dark:border-slate-800/60 dark:bg-slate-900/90">
           {results.length > 0 ? (
             <div className="max-h-[300px] overflow-y-auto pr-1">
               {results.map(({ subject, topic }) => (
                <Link
                  key={`${subject.id}-${topic.id}`}
                  href={`/${subject.id}/${topic.id}`}
                  className="group flex flex-col rounded-xl px-4 py-2.5 transition-colors hover:bg-slate-100/80 dark:hover:bg-slate-800/50"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="font-semibold text-slate-800 group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-400">
                    {topic.title}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {subject.title}
                    </span>
                  </div>
                </Link>
              ))}
             </div>
           ) : (
            !loading && (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-slate-500">No results found for "{query}"</p>
              </div>
            )
           )}
        </div>
      )}
    </div>
  );
}
