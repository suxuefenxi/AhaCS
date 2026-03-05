import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'CS Visualization Learning',
  description: 'AI-generated interactive visualizations for Computer Science topics',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="antialiased font-sans min-h-screen bg-[#FAFAF9] dark:bg-[#09090b] text-slate-900 dark:text-slate-50 selection:bg-indigo-500/30">
        <div className="flex min-h-screen flex-col relative overflow-hidden">
          {/* Background Ambient Glow */}
          <div className="fixed inset-0 z-[-1] pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[120px]" />
            <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-500/5 blur-[100px]" />
          </div>

          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
          
          <footer className="border-t border-slate-200/60 dark:border-slate-800/60 py-8 mt-auto backdrop-blur-sm bg-white/30 dark:bg-black/30">
            <div className="container flex flex-col items-center justify-center gap-4 max-w-7xl mx-auto px-4">
              <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                Built by <span className="text-indigo-600 dark:text-indigo-400 font-bold">suxuefenxi</span>
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
