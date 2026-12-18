import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Film,
  Music,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  AGENCY_IMAGES,
  VILA_XURUPITA_CREW,
  ZE_CARIOCA_BIO,
  ZE_LIFESTYLE_SCENES,
  ZE_WARDROBE_HOTSPOTS,
  ZE_WARDROBE_REFERENCE,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface ZeBioSectionProps {
  onPlanWithZe: () => void;
  onPlanWithXurupita?: () => void;
}

export function ZeBioSection({ onPlanWithZe, onPlanWithXurupita }: ZeBioSectionProps) {
  const [activeTabId, setActiveTabId] = useState<
    'origin' | 'style' | 'lifestyle' | 'family' | 'xurupita'
  >('origin');
  const [activeHotspotId, setActiveHotspotId] = useState<string>(ZE_WARDROBE_HOTSPOTS[0].id);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);

  const activeTab =
    ZE_CARIOCA_BIO.tabs.find((tab) => tab.id === activeTabId) || ZE_CARIOCA_BIO.tabs[0];

  const activeHotspot =
    ZE_WARDROBE_HOTSPOTS.find((h) => h.id === activeHotspotId) || ZE_WARDROBE_HOTSPOTS[0];

  const activeScene = ZE_LIFESTYLE_SCENES[activeSceneIndex] || ZE_LIFESTYLE_SCENES[0];

  const handlePrevScene = () => {
    setActiveSceneIndex((idx) => (idx - 1 + ZE_LIFESTYLE_SCENES.length) % ZE_LIFESTYLE_SCENES.length);
  };

  const handleNextScene = () => {
    setActiveSceneIndex((idx) => (idx + 1) % ZE_LIFESTYLE_SCENES.length);
  };

  return (
    <section id="ze-bio" className="py-16 md:py-20 bg-[#FAF7F0] border-t-[1.5px] border-[#1B2B20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            02 · Founder Dossier &amp; Profile
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance]">
            Meet Jose &ldquo;Ze&rdquo; Carioca, Rio&rsquo;s original gentleman parrot
          </h2>
          <p className="mt-4 text-base text-[#1B2B20]/85 leading-relaxed">
            Born{' '}
            <span className="font-mono text-sm font-bold text-[#1B2B20] tabular-nums">
              {ZE_CARIOCA_BIO.bornDate}
            </span>{' '}
            in <strong className="font-semibold text-[#1B2B20]">{ZE_CARIOCA_BIO.birthplace}</strong> —{' '}
            {ZE_CARIOCA_BIO.creatorNote}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 border-[1.5px] border-[#1B2B20] bg-white items-stretch">
          {/* Left Column: Portrait & Vital Stats Dossier */}
          <div className="lg:col-span-5 flex flex-col bg-[#EFE9DB] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] min-w-0">
            <div className="bg-[#FAF7F0] p-4 sm:p-6 flex items-center justify-center border-b-[1.5px] border-[#1B2B20] min-h-[260px] sm:min-h-[290px]">
              <ResilientImage
                src={AGENCY_IMAGES.zeConcierge}
                fallbackSrc={AGENCY_IMAGES.zeConciergeFallback}
                alt="Jose Ze Carioca wearing a straw boater hat, bow tie, tailored navy coat, and holding his umbrella cane"
                aspectClassName="aspect-[1/1]"
                objectFit="contain"
                className="w-full max-h-[280px]"
                fallbackTitle="Jose 'Ze' Carioca · Rio de Janeiro"
              />
            </div>

            <div className="p-4 sm:p-6 md:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-3">
                  Official Agency Dossier
                </p>
                <dl className="divide-y divide-[#1B2B20]/15 text-sm">
                  {ZE_CARIOCA_BIO.vitalStats.map((stat) => (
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
                &ldquo;{ZE_CARIOCA_BIO.motto}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Palm Emerald & Brass Gold Interactive Broadsheet Panel */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#164E36] text-[#F8F5EE] p-4 sm:p-6 md:p-8 min-w-0">
            <div>
              <div
                role="tablist"
                aria-label="Jose Ze Carioca profile sections"
                className="flex flex-wrap gap-2 pb-5 border-b border-white/20"
              >
                {ZE_CARIOCA_BIO.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab.id === tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-3 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border transition-colors whitespace-normal sm:whitespace-nowrap text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                      activeTab.id === tab.id
                        ? 'bg-[#DDAA33] text-[#1B2B20] border-[#1B2B20]'
                        : 'bg-[#103A28] text-[#F8F5EE] border-white/25 hover:bg-[#1B2B20] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 2: Interactive Dapper Wardrobe Reference with Pointers */}
              {activeTabId === 'style' ? (
                <div className="pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] mb-1">
                        Interactive Character Sheet · Click any pointer
                      </p>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug">
                        Dapper Wardrobe Breakdown
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F8F5EE]/85 tabular-nums">
                      <Crosshair className="w-3.5 h-3.5 text-[#DDAA33]" aria-hidden="true" />
                      {activeHotspot.number} / {ZE_WARDROBE_HOTSPOTS.length}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-6 relative aspect-[3/4] w-full max-w-[320px] mx-auto overflow-hidden border-[1.5px] border-[#1B2B20] bg-[#EFE9DB]">
                      <ResilientImage
                        src={ZE_WARDROBE_REFERENCE.image}
                        fallbackSrc={ZE_WARDROBE_REFERENCE.fallbackSrc}
                        alt={ZE_WARDROBE_REFERENCE.alt}
                        aspectClassName="aspect-[3/4]"
                        objectFit="contain"
                        className="w-full h-full"
                        fallbackTitle="Jose Carioca Wardrobe Reference"
                      />

                      {ZE_WARDROBE_HOTSPOTS.map((spot) => {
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
                        {ZE_WARDROBE_HOTSPOTS.map((spot) => {
                          const isSelected = spot.id === activeHotspot.id;
                          return (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => setActiveHotspotId(spot.id)}
                              className={`min-h-[58px] px-3 py-2.5 flex flex-col items-center justify-center gap-0.5 text-center text-xs leading-snug font-medium transition-colors border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                                isSelected
                                  ? 'bg-[#DDAA33] text-[#1B2B20] border-[#1B2B20] font-bold'
                                  : 'bg-[#103A28] text-[#F8F5EE] border-white/25 hover:bg-[#1B2B20]'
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

                      <div className="mt-1 bg-[#103A28] border border-white/25 p-5">
                        <p className="font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-wider">
                          0{activeHotspot.number} · {activeHotspot.category}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-bold text-white">
                          {activeHotspot.label}
                        </h4>
                        <p className="mt-2.5 text-sm text-[#F8F5EE]/90 leading-relaxed">
                          {activeHotspot.description}
                        </p>
                        <p className="mt-3 pt-3 border-t border-white/15 text-xs text-[#EFE9DB]">
                          <strong className="font-semibold text-[#DDAA33]">
                            Ze&rsquo;s style tip:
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
                        Carioca Lifestyle in Rio
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevScene}
                        aria-label="Previous lifestyle illustration"
                        className="w-10 h-10 bg-[#103A28] border border-white/25 hover:bg-[#1B2B20] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-xs text-[#DDAA33] tabular-nums px-1">
                        {activeSceneIndex + 1} / {ZE_LIFESTYLE_SCENES.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextScene}
                        aria-label="Next lifestyle illustration"
                        className="w-10 h-10 bg-[#103A28] border border-white/25 hover:bg-[#1B2B20] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="overflow-hidden border border-white/25 bg-[#103A28]">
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
                    {ZE_LIFESTYLE_SCENES.map((scene, index) => {
                      const isSelected = index === activeSceneIndex;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => setActiveSceneIndex(index)}
                          className={`overflow-hidden border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                            isSelected
                              ? 'border-[#DDAA33] bg-[#1B2B20]'
                              : 'border-white/25 bg-[#103A28] opacity-80 hover:opacity-100'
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
                    {ZE_CARIOCA_BIO.bornDate} · {ZE_CARIOCA_BIO.birthplace}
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
                  Personal guided tours hosted across Copacabana, Lapa &amp; Tijuca
                </span>
                <button
                  type="button"
                  onClick={onPlanWithZe}
                  className="w-full sm:w-auto text-center px-5 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border-[1.5px] border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#164E36] focus-visible:ring-[#DDAA33]"
                >
                  Tour Rio with Ze
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Vila Xurupita Operations Crew: Nestor & Pedrao */}
        <div className="mt-8 border-[1.5px] border-[#1B2B20] bg-white">
          <div className="bg-[#EFE9DB] px-4 sm:px-6 md:px-8 py-5 border-b-[1.5px] border-[#1B2B20] flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-1">
                Vila Xurupita Desk · Rio Operations Crew
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                Ze&rsquo;s Lifelong Neighbors &amp; Partners: Nestor &amp; Pedrao
              </h3>
              <p className="mt-1.5 text-sm text-[#1B2B20]/85 leading-relaxed">
                Straight from the hillside lanes of Vila Xurupita in classic Brazilian Ze Carioca comics—Nestor keeps the ledgers balanced and tends goal for Vila Xurupita F.C., while Pedrao handles heavy Duckburg luggage and anchors Unidos de Vila Xurupita&rsquo;s samba drum line.
              </p>
            </div>
            <button
              type="button"
              onClick={onPlanWithXurupita || onPlanWithZe}
              className="px-4 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
            >
              Book Vila Xurupita Tour
            </button>
          </div>

          <div className="grid md:grid-cols-2 divide-y-[1.5px] md:divide-y-0 md:divide-x-[1.5px] divide-[#1B2B20]">
            {VILA_XURUPITA_CREW.map((member) => (
              <article
                key={member.id}
                className="p-4 sm:p-6 md:p-7 flex flex-col justify-between bg-[#FAF7F0]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1B2B20]/20">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84724] inline-flex items-center gap-1.5">
                      {member.id === 'nestor' ? (
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Music className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {member.speciesRole}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#164E36]">
                      {member.partyRateLabel}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                    {member.name}
                  </h4>
                  <p className="mt-1 font-mono text-xs font-bold text-[#164E36]">
                    {member.agencyTitle}
                  </p>

                  <p className="mt-3 text-sm text-[#1B2B20]/85 leading-relaxed">
                    {member.bio}
                  </p>

                  <dl className="mt-4 pt-4 border-t border-[#1B2B20]/15 space-y-2 text-xs">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <dt className="font-mono uppercase text-[#425246]">Club &amp; School</dt>
                      <dd className="font-semibold text-[#1B2B20] text-right">
                        {member.neighborhoodPost}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <dt className="font-mono uppercase text-[#425246]">Agency Duty</dt>
                      <dd className="font-semibold text-[#1B2B20] text-right">
                        {member.specialty}
                      </dd>
                    </div>
                  </dl>
                </div>

                <blockquote className="mt-5 pt-4 border-t border-dashed border-[#1B2B20]/25 text-xs italic text-[#1B2B20]/90 leading-relaxed">
                  {member.quote}
                </blockquote>
              </article>
            ))}
          </div>
        </div>

        {/* Carioca Family Tree Showcase */}
        <div className="mt-8 bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-4 p-4 sm:p-6 md:p-8 flex flex-col justify-between border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20]">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
                Carioca Clan Archive
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                Jose &ldquo;Ze&rdquo; Carioca&rsquo;s Family Tree
              </h3>
              <p className="mt-3 text-sm text-[#1B2B20]/85 leading-relaxed">
                Hospitality runs in the feathers. Explore Jose&rsquo;s full family lineage—from twin nephews Zico and Zeca to uncles, cousins, and fellow Rio de Janeiro characters who helped shape Brazil&rsquo;s favorite parrot.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#1B2B20]/20 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#1B2B20]/80">
              <button
                type="button"
                onClick={() => setActiveTabId('xurupita')}
                className="inline-flex items-center gap-1.5 font-bold text-[#1B2B20] hover:text-[#B84724] cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[#164E36]" aria-hidden="true" />
                Vila Xurupita · Rio
              </button>
              <button
                type="button"
                onClick={() => setActiveTabId('family')}
                className="font-bold uppercase tracking-wider text-[#164E36] hover:text-[#B84724] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Read Lineage
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white p-4 md:p-6 flex items-center justify-center">
            <ResilientImage
              src={ZE_CARIOCA_BIO.familyTreeImage}
              alt={ZE_CARIOCA_BIO.familyTreeAlt}
              aspectClassName="aspect-[16/9]"
              objectFit="contain"
              className="w-full max-h-[420px] border border-[#1B2B20]"
              fallbackTitle="Jose Carioca Family Tree"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
