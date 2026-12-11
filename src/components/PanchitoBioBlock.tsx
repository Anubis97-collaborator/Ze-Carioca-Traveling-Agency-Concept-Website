import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Crosshair, Film } from 'lucide-react';
import {
  PANCHITO_BIO,
  PANCHITO_LIFESTYLE_SCENES,
  PANCHITO_WARDROBE_HOTSPOTS,
  PANCHITO_WARDROBE_REFERENCE,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface PanchitoBioBlockProps {
  onPlanWithPanchito: () => void;
}

export function PanchitoBioBlock({ onPlanWithPanchito }: PanchitoBioBlockProps) {
  const [activeTabId, setActiveTabId] = useState<'origin' | 'style' | 'lifestyle' | 'family'>(
    'origin'
  );
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    PANCHITO_WARDROBE_HOTSPOTS[0].id
  );
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);

  const dossierTopRef = useRef<HTMLDivElement | null>(null);

  const activeTab =
    PANCHITO_BIO.tabs.find((tab) => tab.id === activeTabId) || PANCHITO_BIO.tabs[0];

  const activeHotspot =
    PANCHITO_WARDROBE_HOTSPOTS.find((h) => h.id === activeHotspotId) ||
    PANCHITO_WARDROBE_HOTSPOTS[0];

  const activeScene =
    PANCHITO_LIFESTYLE_SCENES[activeSceneIndex] || PANCHITO_LIFESTYLE_SCENES[0];

  const handlePrevScene = () => {
    setActiveSceneIndex(
      (idx) => (idx - 1 + PANCHITO_LIFESTYLE_SCENES.length) % PANCHITO_LIFESTYLE_SCENES.length
    );
  };

  const handleNextScene = () => {
    setActiveSceneIndex((idx) => (idx + 1) % PANCHITO_LIFESTYLE_SCENES.length);
  };

  const handleOpenLineageTab = () => {
    setActiveTabId('family');
    dossierTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div>
      {/* Synchronized Section Header */}
      <div className="max-w-2xl mb-12">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
          05 · The Three Caballeros · Mexico Co-Host Dossier
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance]">
          Meet Panchito Pistoles, Mexico&rsquo;s spirited charro host
        </h2>
        <p className="mt-4 text-base text-[#1B2B20]/85 leading-relaxed">
          Premiered{' '}
          <span className="font-mono text-sm font-bold text-[#1B2B20] tabular-nums">
            {PANCHITO_BIO.bornDate}
          </span>{' '}
          for <strong className="font-semibold text-[#1B2B20]">{PANCHITO_BIO.birthplace}</strong> —{' '}
          {PANCHITO_BIO.creatorNote}
        </p>
      </div>

      {/* Synchronized 5/7 Profile Dossier Grid */}
      <div
        ref={dossierTopRef}
        className="grid lg:grid-cols-12 border-[1.5px] border-[#1B2B20] bg-white items-stretch"
      >
        {/* Left Column: Portrait & Official Mexico Dossier */}
        <div className="lg:col-span-5 flex flex-col bg-[#EFE9DB] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] min-w-0">
          <div className="bg-[#FAF7F0] p-4 sm:p-6 flex items-center justify-center border-b-[1.5px] border-[#1B2B20] min-h-[260px] sm:min-h-[290px]">
            <ResilientImage
              src={PANCHITO_BIO.profileImage}
              fallbackSrc={PANCHITO_BIO.profileFallback}
              alt={PANCHITO_BIO.profileAlt}
              aspectClassName="aspect-[1/1]"
              objectFit="contain"
              className="w-full max-h-[280px]"
              fallbackTitle="Panchito Pistoles · Guadalajara & Mexico City"
            />
          </div>

          <div className="p-4 sm:p-6 md:p-7 flex-1 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-3">
                Official Mexico Dossier
              </p>
              <dl className="divide-y divide-[#1B2B20]/15 text-sm">
                {PANCHITO_BIO.vitalStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                  >
                    <dt className="font-mono text-xs text-[#1B2B20]/70 shrink-0">{stat.label}</dt>
                    <dd className="font-medium text-[#1B2B20] text-left sm:text-right tabular-nums min-w-0">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-6 pt-5 border-t border-dashed border-[#1B2B20]/25 text-xs italic text-[#1B2B20]/85 leading-relaxed">
              &ldquo;{PANCHITO_BIO.motto}&rdquo;
            </p>
          </div>
        </div>

        {/* Right Column: Charro Vermilion & Brass Gold Interactive Profile */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#B84724] text-[#F8F5EE] p-4 sm:p-6 md:p-8 min-w-0">
          <div>
            <div
              role="tablist"
              aria-label="Panchito Pistoles profile sections"
              className="flex flex-wrap gap-2 pb-5 border-b border-white/25"
            >
              {PANCHITO_BIO.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab.id === tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-3 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border transition-colors whitespace-normal sm:whitespace-nowrap text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                    activeTab.id === tab.id
                      ? 'bg-[#DDAA33] text-[#1B2B20] border-[#1B2B20]'
                      : 'bg-[#99391B] text-[#F8F5EE] border-white/25 hover:bg-[#1B2B20] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 2: Interactive Charro Wardrobe Reference with Pointers */}
            {activeTabId === 'style' ? (
              <div className="pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] mb-1">
                      Interactive Character Sheet · Click any pointer
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug">
                      Charro Wardrobe Breakdown
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F8F5EE]/90 tabular-nums">
                    <Crosshair className="w-3.5 h-3.5 text-[#DDAA33]" aria-hidden="true" />
                    {activeHotspot.number} / {PANCHITO_WARDROBE_HOTSPOTS.length}
                  </span>
                </div>

                <div className="grid md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-6 relative aspect-square w-full max-w-[340px] mx-auto overflow-hidden border-[1.5px] border-[#1B2B20] bg-white">
                    <ResilientImage
                      src={PANCHITO_WARDROBE_REFERENCE.image}
                      fallbackSrc={PANCHITO_WARDROBE_REFERENCE.fallbackSrc}
                      alt={PANCHITO_WARDROBE_REFERENCE.alt}
                      aspectClassName="aspect-square"
                      objectFit="contain"
                      className="w-full h-full"
                      fallbackTitle="Panchito Pistoles Wardrobe Reference"
                    />

                    {PANCHITO_WARDROBE_HOTSPOTS.map((spot) => {
                      const isSelected = spot.id === activeHotspot.id;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => setActiveHotspotId(spot.id)}
                          aria-label={`Inspect ${spot.label}`}
                          aria-pressed={isSelected}
                          style={{
                            left: `${spot.xPercent}%`,
                            top: `${spot.yPercent}%`,
                          }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center border-2 transition-transform duration-150 cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isSelected
                              ? 'bg-[#DDAA33] text-[#1B2B20] border-[#1B2B20] scale-115 z-20'
                              : 'bg-[#1B2B20] text-white border-white hover:scale-110 z-10'
                          }`}
                        >
                          {spot.number}
                        </button>
                      );
                    })}
                  </div>

                  <div className="md:col-span-6 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2">
                      {PANCHITO_WARDROBE_HOTSPOTS.map((spot) => {
                        const isSelected = spot.id === activeHotspot.id;
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => setActiveHotspotId(spot.id)}
                            className={`min-h-[58px] px-3 py-2.5 flex flex-col items-center justify-center gap-0.5 text-center text-xs leading-snug font-medium transition-colors border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                              isSelected
                                ? 'bg-[#DDAA33] text-[#1B2B20] border-[#1B2B20] font-bold'
                                : 'bg-[#99391B] text-[#F8F5EE] border-white/25 hover:bg-[#1B2B20]'
                            }`}
                          >
                            <span className="font-mono text-xs tabular-nums">
                              0{spot.number}.
                            </span>
                            <span className="whitespace-normal break-words [text-wrap:balance]">
                              {spot.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-1 bg-[#99391B] border border-white/25 p-5">
                      <p className="font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-wider">
                        0{activeHotspot.number} · {activeHotspot.category}
                      </p>
                      <h4 className="mt-1 font-display text-xl font-bold text-white">
                        {activeHotspot.label}
                      </h4>
                      <p className="mt-2.5 text-sm text-[#F8F5EE]/95 leading-relaxed">
                        {activeHotspot.description}
                      </p>
                      <p className="mt-3 pt-3 border-t border-white/20 text-xs text-[#EFE9DB]">
                        <strong className="font-semibold text-[#DDAA33]">
                          Panchito&rsquo;s style tip:
                        </strong>{' '}
                        {activeHotspot.packingTip}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTabId === 'lifestyle' ? (
              <div className="pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] mb-1">
                      Film &amp; Comic Chronicles · Storyboard
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug">
                      Charro Lifestyle in Mexico
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevScene}
                      aria-label="Previous lifestyle illustration"
                      className="w-10 h-10 bg-[#99391B] border border-white/25 hover:bg-[#1B2B20] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-xs text-[#DDAA33] tabular-nums px-1">
                      {activeSceneIndex + 1} / {PANCHITO_LIFESTYLE_SCENES.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextScene}
                      aria-label="Next lifestyle illustration"
                      className="w-10 h-10 bg-[#99391B] border border-white/25 hover:bg-[#1B2B20] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="overflow-hidden border border-white/25 bg-[#99391B]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1B2B20]">
                    <ResilientImage
                      src={activeScene.image}
                      alt={activeScene.imageAlt}
                      aspectClassName="aspect-[16/9]"
                      className="w-full h-full object-cover"
                      fallbackTitle={activeScene.title}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 py-4">
                      <p className="font-mono text-[11px] text-[#DDAA33]">
                        {activeScene.year} · {activeScene.location}
                      </p>
                      <p className="font-display text-xl font-bold text-white mt-0.5">
                        {activeScene.title}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#EFE9DB] mb-2">
                      <Film className="w-3.5 h-3.5 text-[#DDAA33]" aria-hidden="true" />
                      {activeScene.sourceNote}
                    </p>
                    <p className="text-sm text-[#F8F5EE] leading-relaxed">
                      {activeScene.caption}
                    </p>
                    <p className="mt-3 text-xs italic font-medium text-[#DDAA33]">
                      {activeScene.dialogue}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 min-[440px]:grid-cols-3 gap-2.5 sm:gap-3">
                  {PANCHITO_LIFESTYLE_SCENES.map((scene, index) => {
                    const isSelected = index === activeSceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveSceneIndex(index)}
                        className={`overflow-hidden border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                          isSelected
                            ? 'border-[#DDAA33] bg-[#1B2B20]'
                            : 'border-white/25 bg-[#99391B] opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[16/9] w-full overflow-hidden">
                          <ResilientImage
                            src={scene.image}
                            alt={scene.imageAlt}
                            aspectClassName="aspect-[16/9]"
                            className="w-full h-full object-cover"
                            fallbackTitle={scene.title}
                          />
                        </div>
                        <span className="block px-2.5 py-1.5 font-mono text-[10px] font-bold text-white truncate">
                          {scene.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="pt-6">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#DDAA33] mb-2">
                  {PANCHITO_BIO.bornDate} · {PANCHITO_BIO.birthplace}
                </p>
                <h3 className="font-display text-2xl md:text-4xl font-bold text-white leading-[1.05] [text-wrap:balance]">
                  {activeTab.heading}
                </h3>

                <div className="mt-5 space-y-4 text-base text-[#F8F5EE]/95 leading-relaxed">
                  {activeTab.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-white/20">
            <dl className="grid sm:grid-cols-3 gap-5 pb-6 border-b border-white/20">
              {activeTab.details.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#EFE9DB]/80">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#DDAA33] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#F8F5EE]/85">
                Hosted across CDMX, Patzcuaro, Veracruz &amp; Acapulco with Ze &amp; Donald Duck
              </span>
              <button
                type="button"
                onClick={onPlanWithPanchito}
                className="w-full sm:w-auto text-center px-5 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border-[1.5px] border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#B84724] focus-visible:ring-[#DDAA33]"
              >
                Tour Mexico with Panchito
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized Family Lineage Showcase */}
      <div className="mt-8 bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] grid lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-4 p-4 sm:p-6 md:p-8 flex flex-col justify-between border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20]">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
              Quintero-Gonzalez Clan Archive
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
              Panchito Pistoles&rsquo; Family Lineage
            </h3>
            <p className="mt-3 text-sm text-[#1B2B20]/85 leading-relaxed">
              Chivalry and song run deep from Guadalajara to Mexico City. Explore the Quintero-Gonzalez charro lineage—alongside loyal steed Senor Martinez and his lifelong Three Caballeros brothers.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#1B2B20]/20 flex items-center justify-between gap-4 font-mono text-xs text-[#1B2B20]/80">
            <span>Guadalajara · Jalisco &amp; CDMX</span>
            <button
              type="button"
              onClick={handleOpenLineageTab}
              className="font-bold uppercase tracking-wider text-[#B84724] hover:text-[#164E36] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Read Lineage
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white p-4 md:p-6 flex items-center justify-center">
          <ResilientImage
            src={PANCHITO_BIO.familyTreeImage}
            alt={PANCHITO_BIO.familyTreeAlt}
            aspectClassName="aspect-[16/9]"
            objectFit="contain"
            className="w-full max-h-[420px] border border-[#1B2B20]"
            fallbackTitle="Quintero-Gonzalez Family Lineage"
          />
        </div>
      </div>
    </div>
  );
}
