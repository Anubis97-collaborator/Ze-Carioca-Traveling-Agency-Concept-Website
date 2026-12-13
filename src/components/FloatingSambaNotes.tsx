interface FloatingSambaNotesProps {
  active: boolean;
  theme?: 'samba' | 'mariachi';
}

interface NoteSpec {
  id: string;
  variant: 'eighth' | 'beamed' | 'double';
  positionClass: string;
  animClass: string;
  delay: string;
  sambaColorClass: string;
  mariachiColorClass: string;
  sizeClass: string;
}

const NOTE_SPECS: NoteSpec[] = [
  {
    id: 'n1',
    variant: 'beamed',
    positionClass: 'top-3 right-4',
    animClass: 'samba-note-float-a',
    delay: '0ms',
    sambaColorClass: 'text-[#B84724]',
    mariachiColorClass: 'text-[#B84724]',
    sizeClass: 'w-6 h-6',
  },
  {
    id: 'n2',
    variant: 'eighth',
    positionClass: 'top-8 right-12',
    animClass: 'samba-note-float-b',
    delay: '320ms',
    sambaColorClass: 'text-[#164E36]',
    mariachiColorClass: 'text-[#164E36]',
    sizeClass: 'w-5 h-5',
  },
  {
    id: 'n3',
    variant: 'double',
    positionClass: 'top-4 left-6',
    animClass: 'samba-note-float-c',
    delay: '560ms',
    sambaColorClass: 'text-[#DDAA33]',
    mariachiColorClass: 'text-[#DDAA33]',
    sizeClass: 'w-6 h-6',
  },
  {
    id: 'n4',
    variant: 'eighth',
    positionClass: 'bottom-14 right-6',
    animClass: 'samba-note-float-a',
    delay: '840ms',
    sambaColorClass: 'text-[#1B2B20]',
    mariachiColorClass: 'text-[#164E36]',
    sizeClass: 'w-5 h-5',
  },
  {
    id: 'n5',
    variant: 'beamed',
    positionClass: 'bottom-12 left-10',
    animClass: 'samba-note-float-b',
    delay: '1120ms',
    sambaColorClass: 'text-[#B84724]',
    mariachiColorClass: 'text-[#B84724]',
    sizeClass: 'w-6 h-6',
  },
  {
    id: 'n6',
    variant: 'double',
    positionClass: 'top-16 right-8',
    animClass: 'samba-note-float-c',
    delay: '1420ms',
    sambaColorClass: 'text-[#164E36]',
    mariachiColorClass: 'text-[#DDAA33]',
    sizeClass: 'w-5 h-5',
  },
];

function MusicalNoteGlyph({
  variant,
  className,
}: {
  variant: NoteSpec['variant'];
  className?: string;
}) {
  if (variant === 'beamed') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M10 20V7L23 4.5V17.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M10 10.5L23 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse
          cx="7.5"
          cy="20.5"
          rx="3.4"
          ry="2.5"
          transform="rotate(-18 7.5 20.5)"
          fill="currentColor"
        />
        <ellipse
          cx="20.5"
          cy="18"
          rx="3.4"
          ry="2.5"
          transform="rotate(-18 20.5 18)"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (variant === 'double') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M9 21V6.5L22 5.5V19.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9 10L22 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M9 13.5L22 12.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse
          cx="6.8"
          cy="21.2"
          rx="3.2"
          ry="2.3"
          transform="rotate(-16 6.8 21.2)"
          fill="currentColor"
        />
        <ellipse
          cx="19.8"
          cy="19.8"
          rx="3.2"
          ry="2.3"
          transform="rotate(-16 19.8 19.8)"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 21V5.5C15.5 7 18.5 9.2 18.2 13"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="9"
        cy="21.5"
        rx="3.8"
        ry="2.7"
        transform="rotate(-20 9 21.5)"
        fill="currentColor"
      />
    </svg>
  );
}

export function FloatingSambaNotes({
  active,
  theme = 'samba',
}: FloatingSambaNotesProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-visible"
    >
      {NOTE_SPECS.map((note) => {
        const colorClass =
          theme === 'mariachi' ? note.mariachiColorClass : note.sambaColorClass;
        return (
          <span
            key={note.id}
            style={{ animationDelay: note.delay }}
            className={`absolute ${note.positionClass} ${colorClass} ${note.animClass} drop-shadow-[1px_1px_0_rgba(248,245,238,0.95)]`}
          >
            <MusicalNoteGlyph variant={note.variant} className={note.sizeClass} />
          </span>
        );
      })}
    </div>
  );
}
