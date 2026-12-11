import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopBarProps {
  onBookClick: () => void;
}

export function TopBar({ onBookClick }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#experiences', label: 'Experiences' },
    { href: '#ze-bio', label: "Ze's Bio" },
    { href: '#hotels', label: '1940s Hotels' },
    { href: '#mexico', label: 'Mexico' },
    { href: '#packing-list', label: 'Packing List' },
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EE]/95 backdrop-blur-sm border-b-2 border-[#1B2B20]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl md:text-2xl font-bold uppercase tracking-tight text-[#1B2B20] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
        >
          Ze Carioca Traveling Agency
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#1B2B20]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#B84724] hover:underline underline-offset-4 decoration-[#B84724] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] px-1 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-white bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t-[1.5px] border-[#1B2B20] bg-[#EFE9DB] px-6 py-4 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleMobileNav}
              className="py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#1B2B20] hover:text-[#B84724] border-b border-[#1B2B20]/15 last:border-b-0 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
