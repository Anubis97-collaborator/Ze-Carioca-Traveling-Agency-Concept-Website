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
        <p className="text-xs font-medium text-[#A63A24] mb-2">
          05. The Three Caballeros · Mexico Co-Host Biography
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
          Meet Panchito Pistoles, Mexico&rsquo;s spirited charro host
        </h2>
        <p className="mt-3 text-base text-[#4B5B53] leading-relaxed">
          Premiered{' '}
          <span className="font-mono text-sm font-medium text-[#13221C] tabular-nums">
            {PANCHITO_BIO.bornDate}
          </span>{' '}
          for <strong className="font-semibold text-[#13221C]">{PANCHITO_BIO.birthplace}</strong> —{' '}
          {PANCHITO_BIO.creatorNote}
        </p>
      </div>

      {/* Synchronized 5/7 Profile Dossier Grid */}
      <div ref={dossierTopRef} className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Portrait & Official Mexico Dossier */}
        <div className="lg:col-span-5 flex flex-col bg-[#FAF9F6] border border-[#E2E7E1] rounded-xl overflow-hidden">
          <div className="bg-[#FDF4E3] p-6 flex items-center justify-center border-b border-[#EFE0C2] min-h-[290px]">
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

          <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#A63A24] mb-3">
                Official Mexico Dossier
              </p>
              <dl className="divide-y divide-[#E2E7E1] text-sm">
                {PANCHITO_BIO.vitalStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-[#4B5B53] shrink-0">{stat.label}</dt>
                    <dd className="font-medium text-[#13221C] text-right tabular-nums">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-6 pt-5 border-t border-[#E2E7E1] text-xs italic text-[#162E4D] leading-relaxed">
              &ldquo;{PANCHITO_BIO.motto}&rdquo;
            </p>
          </div>
        </div>

        {/* Right Column: Charro Crimson & Gold Interactive Profile */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#A63A24] text-white border border-[#8A2F1C] rounded-xl p-6 md:p-8">
          <div>
            <div
              role="tablist"
              aria-label="Panchito Pistoles profile sections"
              className="flex flex-wrap gap-2 pb-5 border-b border-white/15"
            >
              {PANCHITO_BIO.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab.id === tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B] ${
                    activeTab.id === tab.id
                      ? 'bg-[#FFD43B] text-[#13221C]'
                      : 'bg-[#8A2F1C] text-[#FFF5F2] border border-[#C85A42] hover:bg-[#732515] hover:text-white'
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
                    <p className="text-xs font-medium text-[#FFE066] mb-1">
                      Interactive Character Sheet · Click any numbered pointer
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                      Charro Wardrobe Breakdown
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FFD6CC] tabular-nums">
                    <Crosshair className="w-3.5 h-3.5 text-[#FFE066]" aria-hidden="true" />
                    {activeHotspot.number} / {PANCHITO_WARDROBE_HOTSPOTS.length}
                  </span>
                </div>

                <div className="grid md:grid-cols-12 gap-6 items-start">
                  {/* Reference Sheet with Interactive Pointer Pins */}
                  <div className="md:col-span-6 relative aspect-square w-full max-w-[340px] mx-auto rounded-xl overflow-hidden border border-white/20 bg-white">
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
                              ? 'bg-[#FFD43B] text-[#13221C] border-[#13221C] scale-115 z-20'
                              : 'bg-[#162E4D] text-white border-white hover:scale-110 z-10'
                          }`}
                        >
                          {spot.number}
                        </button>
                      );
                    })}
                  </div>

                  {/* Wardrobe Item Selector & Detail Card */}
                  <div className="md:col-span-6 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2">
                      {PANCHITO_WARDROBE_HOTSPOTS.map((spot) => {
                        const isSelected = spot.id === activeHotspot.id;
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => setActiveHotspotId(spot.id)}
                            className={`min-h-[58px] px-3 py-2.5 rounded-lg flex flex-col items-center justify-center gap-0.5 text-center text-xs leading-snug font-medium transition-colors border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B] ${
                              isSelected
                                ? 'bg-[#FFD43B] text-[#13221C] border-[#FFD43B] font-semibold'
                                : 'bg-[#8A2F1C] text-[#FFF5F2] border-[#C85A42] hover:bg-[#732515]'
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

                    <div className="mt-1 bg-[#8A2F1C] border border-[#C85A42] rounded-xl p-5">
                      <p className="font-mono text-[11px] text-[#FFE066] uppercase tracking-wider">
                        0{activeHotspot.number} · {activeHotspot.category}
                      </p>
                      <h4 className="mt-1 font-display text-xl font-semibold text-white">
                        {activeHotspot.label}
                      </h4>
                      <p className="mt-2.5 text-sm text-[#FFF5F2] leading-relaxed">
                        {activeHotspot.description}
                      </p>
                      <p className="mt-3 pt-3 border-t border-white/15 text-xs text-[#FFD6CC]">
                        <strong className="font-semibold text-[#FFE066]">
                          Panchito&rsquo;s style tip:
                        </strong>{' '}
                        {activeHotspot.packingTip}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTabId === 'lifestyle' ? (
              /* Tab 3: Interactive Film & Comic Storyboard Viewer */
              <div className="pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="text-xs font-medium text-[#FFE066] mb-1">
                      Film &amp; Comic Chronicles · Interactive Storyboard
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                      Charro Lifestyle in Mexico
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevScene}
                      aria-label="Previous lifestyle illustration"
                      className="w-10 h-10 rounded-lg bg-[#8A2F1C] border border-[#C85A42] hover:bg-[#732515] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B]"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-xs text-[#FFE066] tabular-nums px-1">
                      {activeSceneIndex + 1} / {PANCHITO_LIFESTYLE_SCENES.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextScene}
                      aria-label="Next lifestyle illustration"
                      className="w-10 h-10 rounded-lg bg-[#8A2F1C] border border-[#C85A42] hover:bg-[#732515] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B]"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Scene Frame */}
                <div className="rounded-xl overflow-hidden border border-white/20 bg-[#8A2F1C]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#732515]">
                    <ResilientImage
                      src={activeScene.image}
                      alt={activeScene.imageAlt}
                      aspectClassName="aspect-[16/9]"
                      className="w-full h-full object-cover"
                      fallbackTitle={activeScene.title}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 py-4">
                      <p className="font-mono text-[11px] text-[#FFE066]">
                        {activeScene.year} · {activeScene.location}
                      </p>
                      <p className="font-display text-lg font-semibold text-white mt-0.5">
                        {activeScene.title}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#FFD6CC] mb-2">
                      <Film className="w-3.5 h-3.5 text-[#FFE066]" aria-hidden="true" />
                      {activeScene.sourceNote}
                    </p>
                    <p className="text-sm text-[#FFF5F2] leading-relaxed">
                      {activeScene.caption}
                    </p>
                    <p className="mt-3 text-xs italic font-medium text-[#FFE066]">
                      {activeScene.dialogue}
                    </p>
                  </div>
                </div>

                {/* Scene Quick-Switch Thumbnails */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {PANCHITO_LIFESTYLE_SCENES.map((scene, index) => {
                    const isSelected = index === activeSceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveSceneIndex(index)}
                        className={`rounded-lg overflow-hidden border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B] ${
                          isSelected
                            ? 'border-[#FFD43B] ring-1 ring-[#FFD43B] bg-[#732515]'
                            : 'border-[#C85A42] bg-[#8A2F1C] opacity-80 hover:opacity-100'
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
                        <span className="block px-2.5 py-1.5 text-[11px] font-medium text-white truncate">
                          {scene.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Tab 1 & Tab 4: Walt Disney Origin & Family Lineage */
              <div className="pt-6">
                <p className="text-xs font-medium text-[#FFE066] mb-2">
                  {PANCHITO_BIO.bornDate} · {PANCHITO_BIO.birthplace}
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-white leading-snug [text-wrap:balance]">
                  {activeTab.heading}
                </h3>

                <div className="mt-5 space-y-4 text-base text-[#FFF5F2] leading-relaxed">
                  {activeTab.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-white/15">
            <dl className="grid sm:grid-cols-3 gap-5 pb-6 border-b border-white/15">
              {activeTab.details.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-[#FFD6CC]">{item.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#FFE066] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#FFE9E3]">
                Hosted across CDMX, Patzcuaro, Veracruz &amp; Acapulco with Ze &amp; Donald Duck
              </span>
              <button
                type="button"
                onClick={onPlanWithPanchito}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#162E4D] hover:bg-[#10223A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#A63A24] focus-visible:ring-[#FFD43B]"
              >
                Tour Mexico with Panchito
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized Family Lineage Showcase */}
      <div className="mt-10 bg-[#FAF9F6] border border-[#E2E7E1] rounded-xl overflow-hidden grid lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E7E1]">
          <div>
            <p className="text-xs font-medium text-[#A63A24] mb-2">
              Quintero-Gonzalez Clan Archive
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#13221C] leading-snug">
              Panchito Pistoles&rsquo; Family Lineage
            </h3>
            <p className="mt-3 text-sm text-[#4B5B53] leading-relaxed">
              Chivalry and song run deep from Guadalajara to Mexico City. Explore the Quintero-Gonzalez charro lineage—alongside loyal steed Senor Martinez and his lifelong Three Caballeros brothers.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E2E7E1] flex items-center justify-between gap-4 text-xs text-[#4B5B53]">
            <span>Guadalajara · Jalisco &amp; CDMX</span>
            <button
              type="button"
              onClick={handleOpenLineageTab}
              className="font-semibold text-[#A63A24] hover:text-[#8A2F1C] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Read Lineage Notes
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 bg-[#FDF4E3]/70 p-4 md:p-6 flex items-center justify-center">
          <ResilientImage
            src={PANCHITO_BIO.familyTreeImage}
            alt={PANCHITO_BIO.familyTreeAlt}
            aspectClassName="aspect-[16/9]"
            objectFit="contain"
            className="w-full max-h-[420px] rounded-lg"
            fallbackTitle="Quintero-Gonzalez Family Lineage"
          />
        </div>
      </div>
    </div>
  );
}
