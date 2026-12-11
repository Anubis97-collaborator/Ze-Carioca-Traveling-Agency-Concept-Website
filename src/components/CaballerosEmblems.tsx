export function ZeCariocaFaceEmblem({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] p-0.5 overflow-hidden ${className}`}
    >
      <img
        src="/assets/aistudio/image_c42046c3.png"
        alt="Ze Carioca playing umbrella flute"
        className="w-full h-full object-contain block"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}

export function MexicoFlagEmblem({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="26.5" height="18.5" fill="#FFFFFF" stroke="#1B2B20" strokeWidth="1.5" />
      <rect x="1.5" y="1.5" width="8.3" height="17" fill="#164E36" />
      <rect x="18.2" y="1.5" width="8.3" height="17" fill="#B84724" />
      {/* Stylized Eagle & Nopal Crest */}
      <path d="M11.5 11.8C12.3 13 15.7 13 16.5 11.8" stroke="#164E36" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="14" cy="9.2" r="2.1" fill="#9A6B2F" stroke="#1B2B20" strokeWidth="0.8" />
      <path d="M12.2 8.4L14 7.3L15.8 8.4" stroke="#1B2B20" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

export function PackingSuitcaseListEmblem({ className = 'w-6 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Checklist Sheet Peeking on Left */}
      <rect x="1.5" y="1.5" width="12.5" height="17" fill="#FAF7F0" stroke="#1B2B20" strokeWidth="1.4" />
      <path d="M4 5.5L5.3 6.8L7.4 4.4" stroke="#164E36" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="8.8" y1="6" x2="11.8" y2="6" stroke="#1B2B20" strokeWidth="1.2" />
      <path d="M4 10L5.3 11.3L7.4 8.9" stroke="#164E36" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="8.8" y1="10.5" x2="11.8" y2="10.5" stroke="#1B2B20" strokeWidth="1.2" />
      <line x1="4" y1="14.8" x2="11.8" y2="14.8" stroke="#B84724" strokeWidth="1.2" />

      {/* Vintage Strapped Travel Suitcase on Right */}
      <path d="M17.5 6V4C17.5 3.2 18.2 2.5 19 2.5H24C24.8 2.5 25.5 3.2 25.5 4V6" stroke="#1B2B20" strokeWidth="1.5" />
      <rect x="12.5" y="6" width="18" height="14" rx="1.5" fill="#DDAA33" stroke="#1B2B20" strokeWidth="1.5" />
      {/* Leather Straps */}
      <rect x="16.2" y="6" width="2.2" height="14" fill="#B84724" stroke="#1B2B20" strokeWidth="0.9" />
      <rect x="24.6" y="6" width="2.2" height="14" fill="#B84724" stroke="#1B2B20" strokeWidth="0.9" />
      {/* Brass Travel Label */}
      <rect x="19.5" y="10.2" width="4" height="3.2" fill="#FAF7F0" stroke="#1B2B20" strokeWidth="0.9" />
    </svg>
  );
}

export function BrazilFlagEmblem({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="26.5" height="18.5" fill="#164E36" stroke="#1B2B20" strokeWidth="1.5" />
      <path d="M14 3.2L24 10L14 16.8L4 10L14 3.2Z" fill="#DDAA33" stroke="#1B2B20" strokeWidth="0.9" />
      <circle cx="14" cy="10" r="3.4" fill="#1D4E89" stroke="#1B2B20" strokeWidth="0.8" />
      <path d="M10.8 9.6C12.8 9.1 15.2 9.4 17.2 10.4" stroke="#FAF7F0" strokeWidth="1.1" />
    </svg>
  );
}

export function ZeBoaterCaneEmblem({ className = 'w-5 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Straw Boater Hat */}
      <path d="M7.5 11L9.2 4.5H18.8L20.5 11H7.5Z" fill="#E8BA4A" stroke="#1B2B20" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="7.8" y="8.6" width="12.4" height="2.2" fill="#B84724" stroke="#1B2B20" strokeWidth="0.8" />
      <ellipse cx="14" cy="11.5" rx="11.5" ry="2.2" fill="#DDAA33" stroke="#1B2B20" strokeWidth="1.4" />
      {/* Umbrella Cane */}
      <line x1="6" y1="17.5" x2="21.5" y2="17.5" stroke="#1B2B20" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M21.5 17.5C23.5 17.5 24.5 16 24.5 14.8C24.5 13.8 23.6 13.2 22.8 13.2" stroke="#1B2B20" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function VintageHotelKeyEmblem({ className = 'w-5 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 1940s Diamond Brass Key Fob */}
      <path d="M10.5 2L18 11L10.5 20L3 11L10.5 2Z" fill="#DDAA33" stroke="#1B2B20" strokeWidth="1.4" />
      <circle cx="10.5" cy="7" r="1.4" fill="#FAF7F0" stroke="#1B2B20" strokeWidth="1" />
      {/* Brass Key Stem */}
      <circle cx="18" cy="11" r="2.8" fill="#EFE9DB" stroke="#1B2B20" strokeWidth="1.4" />
      <line x1="20.8" y1="11" x2="26.5" y2="11" stroke="#1B2B20" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="23.5" y1="11" x2="23.5" y2="14" stroke="#1B2B20" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="25.8" y1="11" x2="25.8" y2="13.5" stroke="#1B2B20" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CaballerosTicketEmblem({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 3.5H20V7C18.9 7 18.2 7.9 18.2 9C18.2 10.1 18.9 11 20 11V14.5H2V11C3.1 11 3.8 10.1 3.8 9C3.8 7.9 3.1 7 2 7V3.5Z"
        fill="#DDAA33"
        stroke="#1B2B20"
        strokeWidth="1.4"
      />
      <line x1="7.5" y1="4.5" x2="7.5" y2="13.5" stroke="#1B2B20" strokeWidth="1.2" strokeDasharray="1.8 1.5" />
      <path d="M13.5 6.3L14.2 8.1L16 8.8L14.2 9.5L13.5 11.3L12.8 9.5L11 8.8L12.8 8.1L13.5 6.3Z" fill="#B84724" />
    </svg>
  );
}
