import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  BrazilFlagEmblem,
  CaballerosTicketEmblem,
  MexicoFlagEmblem,
  PackingSuitcaseListEmblem,
  VintageHotelKeyEmblem,
  ZeBoaterCaneEmblem,
  ZeCariocaFaceEmblem,
} from './CaballerosEmblems';

interface TopBarProps {
  onBookClick: () => void;
}

export function TopBar({ onBookClick }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {
      href: '#experiences',
      label: 'Experiences',
      subtitle: 'Rio, Bahia & Amazon',
      emblem: <BrazilFlagEmblem className="w-5 h-3.5 shrink-0" />,
      accentClass: 'hover:border-[#164E36]',
    },
    {
      href: '#ze-bio',
      label: "Ze's Bio",
      subtitle: '1942 Host Dossier',
      emblem: <ZeBoaterCaneEmblem className="w-5 h-4 shrink-0" />,
      accentClass: 'hover:border-[#164E36]',
    },
    {
      href: '#hotels',
      label: '1940s Hotels',
      subtitle: 'Copacabana Ledger',
      emblem: <VintageHotelKeyEmblem className="w-5 h-4 shrink-0" />,
      accentClass: 'hover:border-[#164E36]',
    },
    {
      href: '#mexico',
      label: 'Mexico',
      subtitle: '3 Wings & Flights',
      emblem: <MexicoFlagEmblem className="w-5 h-3.5 shrink-0" />,
      accentClass: 'hover:border-[#B84724]',
    },
    {
      href: '#packing-list',
      label: 'Packing List',
      subtitle: 'Checklist & Valise',
      emblem: <PackingSuitcaseListEmblem className="w-6 h-4 shrink-0" />,
      accentClass: 'hover:border-[#B84724]',
    },
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EE]/95 backdrop-blur-sm border-b-2 border-[#1B2B20]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-3 xl:gap-4">
        {/* Brand Lockup with Ze Carioca Portrait Emblem */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 sm:gap-3 min-w-0 flex-1 xl:flex-initial xl:max-w-[295px] 2xl:max-w-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
        >
          <ZeCariocaFaceEmblem className="w-9 h-9 min-[400px]:w-10 min-[400px]:h-10 sm:w-12 sm:h-12 shrink-0 shadow-[2px_2px_0_#1B2B20]" />
          <span className="min-w-0 flex flex-col">
            <span className="font-display text-[13.5px] min-[390px]:text-[15px] sm:text-[19px] xl:text-[19px] 2xl:text-[21px] font-bold uppercase tracking-tight text-[#1B2B20] leading-[1.04] [text-wrap:balance]">
              Ze Carioca Traveling Agency
            </span>
            <span className="block font-mono text-[8px] min-[390px]:text-[8.5px] sm:text-[9px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-[#B84724] leading-tight mt-0.5">
              The Three Caballeros Charter · Est. 1942
            </span>
          </span>
        </a>

        {/* Desktop Classic Three Caballeros Nav Bar (>= 1280px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-1.5 2xl:gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center gap-1.5 px-2 2xl:px-2.5 py-1.5 bg-[#FAF7F0] hover:bg-[#EFE9DB] border border-[#1B2B20]/40 ${link.accentClass} transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]`}
            >
              {link.emblem}
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Actions + Responsive Drawer Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[42px] px-2.5 sm:px-3.5 py-2 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.06em] text-white bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
          >
            <CaballerosTicketEmblem className="w-4 h-3.5 shrink-0 hidden min-[360px]:block" />
            <span className="sm:hidden">Plan Trip</span>
            <span className="hidden sm:inline">Plan Your Trip</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden min-w-[44px] min-h-[44px] p-2 flex items-center justify-center text-[#1B2B20] bg-white hover:bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & iPad Navigation Drawer (< 1280px) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile and tablet navigation"
          className="xl:hidden border-t-[1.5px] border-[#1B2B20] bg-[#EFE9DB] px-3 sm:px-6 py-4"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="min-h-[52px] px-3.5 py-2.5 bg-[#FAF7F0] hover:bg-white border-[1.5px] border-[#1B2B20] flex items-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
              >
                <span className="w-9 h-7 bg-white border border-[#1B2B20]/30 flex items-center justify-center shrink-0">
                  {link.emblem}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20] truncate">
                    {link.label}
                  </span>
                  <span className="block font-mono text-[10px] text-[#425246] truncate">
                    {link.subtitle}
                  </span>
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                handleMobileNav();
                onBookClick();
              }}
              className="min-h-[52px] px-3.5 py-2.5 bg-[#164E36] hover:bg-[#103A28] text-white border-[1.5px] border-[#1B2B20] flex items-center gap-3 text-left transition-colors cursor-pointer sm:col-span-2 lg:col-span-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
            >
              <span className="w-9 h-7 bg-[#FAF7F0] border border-[#1B2B20] flex items-center justify-center shrink-0">
                <CaballerosTicketEmblem className="w-5 h-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#DDAA33] truncate">
                  Plan Your Trip
                </span>
                <span className="block font-mono text-[10px] text-[#F8F5EE]/90 truncate">
                  Reserve Brazil &amp; Mexico
                </span>
              </span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
