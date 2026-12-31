
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { primaryBtnCls } from '../lib/garage-data';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Explore', href: '/' },
    { label: 'My Garage', href: '/my-garage' },
  ];

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="
      sticky top-0 z-50
      border-b border-line
      bg-bg/90 backdrop-blur-xl
    ">
      <div className="
        mx-auto flex h-[68px] max-w-7xl
        items-center justify-between
        gap-4 px-4 sm:px-6 lg:px-8
      ">

        {/* Logo */}
        <Link
          href="/"
          className="
            flex shrink-0 items-center gap-2
            text-xl font-black tracking-[0.12em]
            text-accent no-underline
          "
        >
          <span className="
            grid h-9 w-9 place-items-center
            rounded-xl bg-accent
            text-sm text-on-accent
          ">
            G.
          </span>
          GARASI.
        </Link>

        {/* Desktop Navigation */}
        <nav className="
          hidden items-center gap-1
          sm:flex
        ">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`
                rounded-lg px-4 py-2.5
                text-sm font-semibold no-underline
                transition-colors
                ${
                  isActive(item.href)
                    ? 'bg-accent/10 text-accent'
                    : 'text-muted hover:bg-surface-2 hover:text-ink'
                }
              `}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Upload Button */}
        <Link
          href="/upload"
          className={`
            inline-flex shrink-0 items-center
            justify-center gap-2
            !rounded-xl !px-3.5 !py-2.5
            text-xs font-bold no-underline
            sm:!px-4 sm:text-sm
            ${primaryBtnCls}
          `}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>

          <span className="hidden xs:inline">Upload Build</span>
          <span className="xs:hidden">Upload</span>
        </Link>
      </div>

      {/* Mobile Navigation */}
      <nav className="
        grid grid-cols-2 gap-2
        border-t border-line
        px-4 py-2.5
        sm:hidden
      ">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? 'page' : undefined}
            className={`
              rounded-lg px-3 py-2
              text-center text-xs font-semibold
              no-underline transition-colors
              ${
                isActive(item.href)
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted hover:bg-surface-2 hover:text-ink'
              }
            `}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
