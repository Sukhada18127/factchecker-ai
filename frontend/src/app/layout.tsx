import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Automated Fact-Checker',
  description: 'AI-Powered Misinformation Detection Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-neutral-950 text-white">
        <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="font-bold text-xl tracking-tighter flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse"></span>
              FactChecker AI
            </div>
            <div className="flex gap-6 text-sm font-medium text-gray-400">
              <span className="hover:text-white cursor-pointer transition-colors">Dashboard</span>
              <span className="hover:text-white cursor-pointer transition-colors">Analytics</span>
              <span className="hover:text-white cursor-pointer transition-colors">API Details</span>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
