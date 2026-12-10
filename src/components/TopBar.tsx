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
    { href: '#drive-vault', label: 'Drive Vault' },
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E2E7E1]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#13221C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] rounded"
        >
          Ze Carioca Traveling Agency
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5B53]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#13221C] hover:underline underline-offset-4 decoration-[#0E6F4E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] rounded px-1 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0E6F4E] hover:bg-[#0A593E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E]"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 text-[#13221C] hover:bg-[#F2F4F1] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E7E1] bg-[#FAF9F6] px-6 py-4 flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleMobileNav}
              className="py-2.5 text-sm font-medium text-[#13221C] hover:text-[#0E6F4E] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
