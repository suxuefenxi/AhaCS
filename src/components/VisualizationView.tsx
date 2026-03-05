'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Maximize2, Minimize2, ChevronDown, ChevronUp } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { Topic, Subject } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button'; // Assuming button exists, if not using standard button
// If Button doesn't exist, I will use standard html <button> with classes. I'll check Button existence later or just use standard div/button.
// Based on previous interaction, ui/button didn't exist. So I will use button.

interface VisualizationViewProps {
  topic: Topic;
  subject: Subject;
}

export function VisualizationView({ topic, subject }: VisualizationViewProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPromptOpen, setIsPromptOpen] = useState(true);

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
        <iframe 
          src={topic.file} 
          className="absolute inset-0 w-full h-full border-none" 
          title={topic.title}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
}
