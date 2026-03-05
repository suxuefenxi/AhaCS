import { getSubjects } from '@/lib/data';
import { SubjectCard } from '@/components/SubjectCard';

export default async function Home() {
  const subjects = await getSubjects();

  return (
    <div className="flex flex-col items-center justify-center space-y-20 py-16">
      
      {/* Hero Section */}
      <div className="relative text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center rounded-full border border-indigo-500/20 bg-indigo-50/50 px-3 py-1 text-sm font-medium text-indigo-600 backdrop-blur-md dark:border-indigo-400/20 dark:bg-indigo-900/20 dark:text-indigo-300">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
          AI-Powered Learning
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
          Visualize <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">CS Concepts</span>
        </h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Master complex algorithms and systems through interactive, AI-generated visualizations.
        </p>
      </div>
      
      {/* Cards Grid */}
      <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
      </div>
    </div>
  );
}
