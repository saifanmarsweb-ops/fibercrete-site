'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    children: [
      { label: 'Who Are We', href: 'https://www.fibercrete.in/who-is-fibercete.html' },
      { label: 'Infrastructure', href: 'https://www.fibercrete.in/infrastructure.html' },
      { label: 'Accreditations / Approvals', href: 'https://www.fibercrete.in/approvals.html' },
    ],
  },
  { label: 'Why FIBERCRETE', href: 'https://www.fibercrete.in/why-fibercete.html' },
  { label: 'FIBERCRETE Fibers', href: 'https://www.fibercrete.in/fibrillated-fiber.html' },
  { label: 'Applications', href: 'https://www.fibercrete.in/applications.html' },
  { label: 'FIBER DOCTOR', href: 'https://www.fibercrete.in/fiber-doctor.html' },
  { label: 'Media', href: 'https://www.fibercrete.in/media.html' },
];

const isExternalHref = (href: string) => href.startsWith('https://');

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setMobileOpen(false);
      setOpenDropdown(null);
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [pathname]);

  const isActive = (item: NavItem) => {
    if (item.href) {
      if (isExternalHref(item.href)) return false;
      return item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
    }
    return !!item.children?.some(
      child => !isExternalHref(child.href) && pathname.startsWith(child.href),
    );
  };

  const Chevron = ({ open }: { open: boolean }) => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <header className="site-header">
      <div
        className="site-header__bar flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center" aria-label="Fibercrete home">
          <Image
            src="/images/logo1.png"
            alt="Fibercrete"
            width={180}
            height={52}
            priority
            className="h-10 w-auto max-sm:h-8"
          />
        </Link>

        {/* Desktop nav – single line */}
        <nav className="max-xl:hidden" aria-label="Main">
          <ul className="flex items-center gap-0.5 whitespace-nowrap">
            {NAV.map(item => {
              const active = isActive(item);
              const hasChildren = !!item.children;
              const open = openDropdown === item.label;

              const base =
                'relative inline-flex items-center uppercase gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors';
              const state = active
                ? 'text-[var(--brand)]'
                : 'hover:bg-[var(--brand)]/5 hover:text-[var(--brand)]';

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenDropdown(o => (o === item.label ? null : item.label))}
                        className={`${base} ${state}`}
                      >
                        {item.label}
                        <Chevron open={open} />
                        {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-(--accent)" />}
                      </button>

                      <ul
                        className={`absolute left-0 top-full w-64 origin-top pt-3 transition-all duration-200
                          ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
                      >
                        <div className="rounded-xl border border-neutral-100 bg-white p-2 shadow-[0_6px_24px_rgba(0,0,0,0.10)]">
                          {item.children!.map(c => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                target="_blank"
                                rel="noreferrer"
                                className={`block rounded-lg px-3.5 py-2.5 text-sm transition-colors
                                  ${pathname.startsWith(c.href)
                                    ? 'bg-[var(--brand)]/10 text-[var(--brand)]'
                                    : 'text-neutral-700 hover:bg-[var(--accent)] hover:text-white'}`}
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </div>
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={item.href!}
                      target={isExternalHref(item.href!) ? '_blank' : undefined}
                      rel={isExternalHref(item.href!) ? 'noreferrer' : undefined}
                      className={`${base} ${state}`}
                    >
                      {item.label}
                      {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)]" />}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right cluster: partner logo + CTA + hamburger */}
        <div className="flex shrink-0 items-center gap-4 max-sm:gap-2">
          <Image
            src="/images/logo-2.png"
            alt="Partner logo"
            width={140}
            height={44}
            className="h-9 w-auto max-sm:h-7"
          />

          <Link
            href="https://www.fibercrete.in/contact-us.html"
            target="_blank"
            rel="noreferrer"
            className="liquid-button group inline-flex items-center gap-2 whitespace-nowrap rounded-full
                       px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-[0_4px_14px_rgba(39,139,196,0.25)]
                       hover:shadow-[0_6px_20px_rgba(39,139,196,0.35)]
                       max-xl:hidden"
          >
            <span>Get A Quote</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}
            className="liquid-button hidden h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl max-xl:flex"
          >
            <span className={`block h-0.5 w-5 bg-white transition-all duration-300 ${mobileOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition-all duration-300 ${mobileOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm xl:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      {/* Mobile drawer */}
      <ul
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`fixed right-0 top-0 z-[60] flex h-screen w-[82%] max-w-xs flex-col gap-0.5 overflow-y-auto
        bg-white px-5 pb-6 pt-5 text-neutral-900 shadow-2xl
          transition-transform duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] xl:hidden
          ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
      <li className="mb-3 flex items-center justify-between border-b border-neutral-200 pb-3">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
          Menu
        </span>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </li>
        {NAV.map(item => {
          const active = isActive(item);
          const hasChildren = !!item.children;
          const open = openDropdown === item.label;

          return (
            <li key={item.label}>
              {hasChildren ? (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(o => (o === item.label ? null : item.label))}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-medium transition-colors
                      ${active ? 'bg-[var(--brand)]/10 text-[var(--brand)]' : 'hover:bg-[var(--brand)]/5'}`}
                  >
                    {item.label}
                    <Chevron open={open} />
                  </button>
                  <ul
                    className={`overflow-hidden pl-3 transition-[max-height] duration-300 ease-out
                      ${open ? 'max-h-[400px]' : 'max-h-0'}`}
                  >
                    {item.children!.map(c => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          target="_blank"
                          rel="noreferrer"
                          className="block rounded-lg px-3 py-2.5 text-sm text-neutral-500 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href!}
                  target={isExternalHref(item.href!) ? '_blank' : undefined}
                  rel={isExternalHref(item.href!) ? 'noreferrer' : undefined}
                  className={`block rounded-xl px-3 py-3.5 text-[15px] font-medium transition-colors
                    ${active ? 'bg-[var(--brand)]/10 text-[var(--brand)]' : 'hover:bg-[var(--brand)]/5'}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}

        <li className="mt-4">
          <Link
            href="https://www.fibercrete.in/contact-us.html"
            target="_blank"
            rel="noreferrer"
            className="liquid-button flex w-full items-center justify-center rounded-full px-5 py-3.5 text-sm
                       font-semibold text-white shadow-[0_4px_14px_rgba(39,139,196,0.25)] hover:shadow-[0_6px_20px_rgba(39,139,196,0.35)]"
          >
            <span>Get A Quote</span>
          </Link>
        </li>
      </ul>
    </header>
  );
}