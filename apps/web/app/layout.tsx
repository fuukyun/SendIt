import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { HeaderNav } from '@/components/header-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { ParcelMark } from '@/components/ui/icons';
import { t } from '@/lib/i18n';
import './globals.css';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: t.appName,
  description: t.tagline,
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f2eb' },
    { media: '(prefers-color-scheme: dark)', color: '#141311' },
  ],
};

/** Runs before first paint to apply saved or OS theme without flashing. */
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('sendit:theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <header className="mx-auto flex w-full max-w-xl items-center gap-2 px-4 pt-6 pb-5 sm:pt-8 sm:pb-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-md pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <span className="grid size-8 place-items-center rounded-md bg-brand-600 text-white">
              <ParcelMark width={18} height={18} />
            </span>
            <span className="text-base font-bold tracking-tight text-ink">{t.appName}</span>
          </Link>
          <HeaderNav />
          <ThemeToggle />
        </header>
        <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-12">{children}</main>
        <footer className="mx-auto w-full max-w-xl border-t border-dashed border-line px-4 py-6 text-center text-xs text-muted">
          {t.footer}
        </footer>
      </body>
    </html>
  );
}
