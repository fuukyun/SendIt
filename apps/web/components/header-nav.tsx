'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { t } from '@/lib/i18n';

const NAV_ITEMS = [
  { href: '/', label: t.nav.send },
  { href: '/history', label: t.nav.history },
] as const;

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label={t.nav.mainLabel} className="ml-auto flex items-center gap-1 text-sm">
      {NAV_ITEMS.map(({ href, label }) => {
        const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`relative inline-flex min-h-11 items-center rounded-md px-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
              active
                ? 'font-semibold text-ink after:absolute after:right-3 after:bottom-1.5 after:left-3 after:h-0.5 after:bg-brand-600'
                : 'text-muted hover:bg-subtle hover:text-ink active:bg-line/50'
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
