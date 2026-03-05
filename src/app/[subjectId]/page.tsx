import { getSubject, getSubjects } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft, PlayCircle, Lock } from 'lucide-react';
import { notFound } from 'next/navigation';
import { cn } from '@/lib/utils';

// 必须添加此函数，告诉 Next.js 在构建时生成哪些静态页面
export async function generateStaticParams() {
  const subjects = await getSubjects();
  return subjects.map((subject) => ({
    subjectId: subject.id,
  }));
}

export default async function SubjectPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = await params;
  
  const subject = await getSubject(subjectId);

  if (!subject) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-12">
      {/* Header */}
      <div className="space-y-6">
        <Link 
          href="/" 
          className="group inline-flex items-center text-sm font-medium text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Subjects
        </Link>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {subject.title}
          </h1>
          <p className="max-w-3xl text-xl leading-relaxed text-slate-500 dark:text-slate-400">
            {subject.description}
          </p>
        </div>
      </div>

      {/* Topics List */}
      <div className="rounded-3xl border border-slate-200/50 bg-white/50 backdrop-blur-sm shadow-xl shadow-slate-200/20 overflow-hidden dark:border-slate-800/50 dark:bg-slate-900/50 dark:shadow-none">
        <div className="border-b border-slate-100 bg-slate-50/50 px-8 py-5 dark:border-slate-800 dark:bg-slate-900/50">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Available Topics
          </h2>
        </div>
        
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {subject.topics.length > 0 ? (
            subject.topics.map((topic, index) => (
              <Link 
                key={topic.id} 
                href={`/${subjectId}/${topic.id}`}
                className="group flex items-center justify-between px-8 py-6 transition-all hover:bg-indigo-50/50 hover:pl-10 dark:hover:bg-indigo-900/10"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 ring-4 ring-white group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 dark:bg-indigo-950 dark:text-indigo-400 dark:ring-slate-900">
                     <span className="text-sm font-bold font-mono">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-indigo-300 text-lg">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Interactive Visualization</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
                    Ready
                  </span>
                  <PlayCircle className="h-6 w-6 text-slate-300 transition-colors group-hover:text-indigo-500 dark:text-slate-600" />
                </div>
              </Link>
            ))
          ) : (
             <div className="flex flex-col items-center justify-center py-20 text-center">
               <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4 dark:bg-slate-800">
                  <Lock className="h-8 w-8 text-slate-400" />
               </div>
               <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Coming Soon</h3>
               <p className="text-slate-500 mt-2 max-w-sm">
                 We are currently generating visualizations for this subject. Check back later!
               </p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
