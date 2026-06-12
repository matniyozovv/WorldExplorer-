import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

// Primary global metadata
export const metadata: Metadata = {
  title: 'WorldExplorer - Dunyo Davlatlari Ma\'lumotlar Platformasi',
  description: 'Next.js 15 va REST Countries API yordamida yaratilgan dunyo mamlakatlari ensiklopediyasi. Davlatlar, poytaxtlar, hududlar va boshqa qiziqarli statistika ma\'lumotlari.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col min-h-screen transition-colors duration-300 antialiased" suppressHydrationWarning>
        <ThemeProvider>
          {/* Header */}
          <Header />

          {/* Main Area */}
          <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            {children}
          </main>

          {/* Footer */}
          <footer
            id="main-footer"
            className="border-t border-zinc-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 py-6 text-center text-xs text-zinc-400 dark:text-zinc-550 transition-colors duration-300"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p>© {new Date().getFullYear()} WorldExplorer. Barcha huquqlar himoyalangan.</p>
              <p className="font-mono text-xs">
                REST Countries API • Next.js bilan qurilgan
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
