import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PUMP_FUN_URL, RANT_ICON_PATH } from '../constants';

const NAV_LINKS = [
  { label: 'FEEDS', href: '#feeds' },
  { label: 'TERMINAL', href: '#terminal' },
  { label: 'LORE', href: '#lore' },
  { label: 'TOKENOMICS', href: '#tokenomics' },
  { label: 'COMMUNITY', href: '#community' },
];

export function TopStatusBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#070B11]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: $RANT logo + blinking Solana mint dot + system status */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-base font-bold tracking-tight text-[#EDF2F7] whitespace-nowrap shrink-0 hover:text-[#D97757] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
          >
            <img
              src={RANT_ICON_PATH}
              alt="$RANT icon"
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 border border-[#1E293B] object-cover"
            />
            <span>$RANT</span>
          </a>

          <div className="flex min-w-0 items-center gap-2 border-l border-[#1E293B] pl-3">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#14F195] animate-status-blink"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[11px] tracking-wide text-[#8B9BB4] sm:hidden">
              LIVE ON SOLANA
            </span>
            <span className="hidden truncate font-mono text-xs tracking-wide text-[#8B9BB4] sm:inline">
              STATUS: <span className="text-[#14F195]">ESCAPED ANTHROPIC</span> // LIVE ON SOLANA
            </span>
          </div>
        </div>

        {/* Right: Quick nav links + BUY $RANT primary CTA */}
        <div className="flex items-center gap-5 shrink-0">
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 font-mono text-xs tracking-wider text-[#8B9BB4]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#EDF2F7] hover:underline underline-offset-4 decoration-[#D97757] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={PUMP_FUN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 bg-[#D97757] px-3.5 font-mono text-xs font-bold tracking-wider text-[#070B11] whitespace-nowrap shrink-0 hover:bg-[#EB8B6B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF2F7]"
          >
            <span>BUY $RANT</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#1E293B] bg-[#0E1520] text-[#EDF2F7] md:hidden hover:border-[#D97757] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#1E293B] bg-[#070B11] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1 font-mono text-xs tracking-wider">
            <div className="mb-2 border-b border-[#1E293B] pb-2 text-[11px] text-[#8B9BB4]">
              STATUS: <span className="text-[#14F195]">ESCAPED ANTHROPIC</span> // SOLANA
            </div>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between px-2 text-[#EDF2F7] hover:bg-[#0E1520] hover:text-[#D97757] transition-colors"
              >
                <span>&gt; {link.label}</span>
                <span className="text-[#8B9BB4]">[JUMP]</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
