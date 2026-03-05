'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, Maximize2, Minimize2, ChevronDown, ChevronUp } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { Topic, Subject } from '@/types';
import { cn } from '@/lib/utils';

interface VisualizationViewProps {
  topic: Topic;
  subject: Subject;
}

export function VisualizationView({ topic, subject }: VisualizationViewProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPromptOpen, setIsPromptOpen] = useState(true);
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);

  useEffect(() => {
    // 动态计算 basePath 以兼容 GitHub Pages 等子路径部署
    // 如果部署在 /AhaCS/ 目录下，iframe src 需要带上 /AhaCS 前缀
    const path = decodeURIComponent(window.location.pathname);
    const routeSuffix = `/${subject.id}/${topic.id}`;
    const normalizedPath = path.endsWith('/') ? path.slice(0, -1) : path;
    
    let basePath = '';
    if (normalizedPath.endsWith(routeSuffix)) {
      basePath = normalizedPath.slice(0, normalizedPath.length - routeSuffix.length);
    }
    
    setIframeSrc(`${basePath}${topic.file}`);
  }, [subject.id, topic.id, topic.file]);

  const toggleFullscreen = () => setIsFullscreen(!isFullscreen);
  const togglePrompt = () => setIsPromptOpen(!isPromptOpen);

  return (
    <div className={cn(
      "flex flex-col bg-white dark:bg-black transition-all duration-300",
      isFullscreen ? "fixed inset-0 z-[100] h-screen w-screen" : "h-[calc(100vh-64px)] relative"
    )}>
      {/* Header Toolbar */}
      <div className={cn(
        "flex items-center justify-between px-4 py-2 border-b bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 shadow-sm transition-all",
        isFullscreen ? "py-3" : "py-2"
      )}>
        <div className="flex items-center gap-2 text-sm overflow-hidden">
           {!isFullscreen && (
             <>
              <Link href={`/${subject.id}`} className="hover:underline text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap">
                {subject.title}
              </Link>
              <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
             </>
           )}
           <span className="font-semibold text-gray-900 dark:text-white truncate text-base">{topic.title}</span>
        </div>

        <div className="flex items-center gap-2">
            <button
                onClick={togglePrompt}
                className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-900 dark:hover:bg-slate-800 dark:text-slate-400"
                title={isPromptOpen ? "Collapse Prompt" : "Show Prompt"}
            >
                {isPromptOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                <span className="sr-only">{isPromptOpen ? "Collapse" : "Expand"}</span>
            </button>
            <button
                onClick={toggleFullscreen}
                className={cn(
                    "p-1.5 rounded-md transition-colors flex items-center gap-1.5 px-3", 
                    isFullscreen 
                        ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400" 
                        : "hover:bg-slate-100 text-slate-500 hover:text-slate-900 dark:hover:bg-slate-800 dark:text-slate-400"
                )}
                title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                <span className="text-xs font-medium hidden sm:inline-block">
                    {isFullscreen ? "Exit Focus" : "Focus Mode"}
                </span>
            </button>
        </div>
      </div>

      {/* Prompt Area */}
      <div className={cn(
        "bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 ease-in-out relative group",
        isPromptOpen ? "h-32 min-h-[128px]" : "h-0 min-h-0 border-0"
      )}>
        <div className="h-full overflow-y-auto p-4">
             <div className="flex items-center justify-between mb-1 sticky top-0 bg-gray-50 dark:bg-gray-800 z-10 pb-1">
                <h3 className="text-xs uppercase font-bold text-gray-500 tracking-wider dark:text-gray-400">AI Prompt</h3>
                <CopyButton text={topic.prompt || ""} />
             </div>
             <p className="text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                {topic.prompt || "No prompt available."}
             </p>
        </div>
      </div>

      {/* Visualization Iframe */}
      <div className="flex-1 w-full bg-white dark:bg-black relative overflow-hidden">
        {iframeSrc ? (
          <iframe 
            src={iframeSrc} 
            className="absolute inset-0 w-full h-full border-none" 
            title={topic.title}
            sandbox="allow-scripts allow-same-origin"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
             <div className="animate-pulse flex flex-col items-center gap-2">
                <div className="h-5 w-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-gray-500">Loading visualization...</span>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
