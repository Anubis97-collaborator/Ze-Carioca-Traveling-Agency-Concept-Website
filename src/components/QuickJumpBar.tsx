import { Compass } from 'lucide-react';

interface QuickJumpItem {
  href: string;
  code: string;
  label: string;
  accent?: 'palm' | 'terracotta';
}

const QUICK_JUMP_ITEMS: QuickJumpItem[] = [
  { href: '#experiences', code: '01', label: 'Rio & Brazil', accent: 'palm' },
  { href: '#ze-bio', code: '02', label: "Ze's Bio", accent: 'palm' },
  { href: '#rocha-vaz', code: '02B', label: 'Rocha Vaz Corp', accent: 'terracotta' },
  { href: '#hotels', code: '03', label: 'Rio Hotels', accent: 'palm' },
  { href: '#wildlife', code: '04', label: 'Birdlife', accent: 'palm' },
  { href: '#mexico', code: '05', label: 'Mexico Wings', accent: 'terracotta' },
  { href: '#packing-list', code: '06', label: 'Packing List', accent: 'terracotta' },
  { href: '#book', code: '07', label: 'Trip Builder & Pass', accent: 'palm' },
  { href: '#drive-vault', code: '08', label: 'Drive Vault', accent: 'terracotta' },
];

export function QuickJumpBar() {
  return (
    <nav
      aria-label="Quick section jump index"
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-2"
    >
      <div className="bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] px-3 sm:px-4 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#B84724] shrink-0">
          <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Quick-Jump Broadsheet Index</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_JUMP_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] border border-[#1B2B20] bg-white hover:bg-[#EFE9DB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
                item.accent === 'terracotta'
                  ? 'hover:border-[#B84724] focus-visible:ring-[#B84724]'
                  : 'hover:border-[#164E36] focus-visible:ring-[#164E36]'
              }`}
            >
              <span
                className={
                  item.accent === 'terracotta' ? 'text-[#B84724]' : 'text-[#164E36]'
                }
              >
                {item.code}
              </span>
              <span className="text-[#1B2B20]">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
