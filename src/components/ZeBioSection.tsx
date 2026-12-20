import { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crosshair,
  Film,
  MapPin,
  MessageSquare,
  Music,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  AGENCY_IMAGES,
  EMPTY_PARTY_COUNTS,
  MixedPartyCounts,
  RioTourGuideId,
  VILA_XURUPITA_BANNER,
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
  partyCounts?: MixedPartyCounts;
  onAddCrewToParty?: (memberId: 'nestor' | 'pedrao') => void;
  selectedTourGuide?: RioTourGuideId;
  onSelectTourGuide?: (guideId: RioTourGuideId) => void;
}

export function ZeBioSection({
  onPlanWithZe,
  onPlanWithXurupita,
  partyCounts = EMPTY_PARTY_COUNTS,
  onAddCrewToParty,
  selectedTourGuide = 'full-crew',
  onSelectTourGuide,
}: ZeBioSectionProps) {
  const [activeTabId, setActiveTabId] = useState<
    'origin' | 'style' | 'lifestyle' | 'family' | 'xurupita'
  >('origin');
  const [activeHotspotId, setActiveHotspotId] = useState<string>(ZE_WARDROBE_HOTSPOTS[0].id);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [activeCrewId, setActiveCrewId] = useState<'nestor' | 'pedrao'>('nestor');
  const [activeStopIndex, setActiveStopIndex] = useState<number>(0);
  const [activePromptIndex, setActivePromptIndex] = useState<number>(0);

  const activeTab =
    ZE_CARIOCA_BIO.tabs.find((tab) => tab.id === activeTabId) || ZE_CARIOCA_BIO.tabs[0];

  const activeHotspot =
    ZE_WARDROBE_HOTSPOTS.find((h) => h.id === activeHotspotId) || ZE_WARDROBE_HOTSPOTS[0];

  const activeScene = ZE_LIFESTYLE_SCENES[activeSceneIndex] || ZE_LIFESTYLE_SCENES[0];

  const activeCrew =
    VILA_XURUPITA_CREW.find((member) => member.id === activeCrewId) || VILA_XURUPITA_CREW[0];
  const activeStop = activeCrew.guidedStops[activeStopIndex] || activeCrew.guidedStops[0];
  const activePrompt =
    activeCrew.dialoguePrompts[activePromptIndex] || activeCrew.dialoguePrompts[0];

  const handleSelectCrew = (id: 'nestor' | 'pedrao') => {
    setActiveCrewId(id);
    setActiveStopIndex(0);
    setActivePromptIndex(0);
  };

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

        {/* Vila Xurupita Community & Interactive Tour Guide Desk: Nestor & Pedrao */}
        <div id="vila-xurupita" className="mt-8 border-[1.5px] border-[#1B2B20] bg-white">
          {/* Hillside Panorama Banner */}
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden border-b-[1.5px] border-[#1B2B20] bg-[#EFE9DB]">
            <ResilientImage
              src={VILA_XURUPITA_BANNER.image}
              alt={VILA_XURUPITA_BANNER.alt}
              aspectClassName="aspect-[16/9]"
              className="w-full h-full object-cover"
              fallbackTitle="Vila Xurupita · Rio de Janeiro"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#DDAA33] mb-1">
                  Vila Xurupita Community Desk · Interactive Tour Guides
                </p>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
                  Meet Nestor &amp; Pedrao in Ze&rsquo;s Rio Neighborhood
                </h3>
                <p className="mt-1.5 text-sm text-[#EFE9DB]/95 leading-relaxed">
                  {VILA_XURUPITA_BANNER.caption}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {onSelectTourGuide && (
                  <button
                    type="button"
                    aria-pressed={selectedTourGuide === 'full-crew'}
                    onClick={() => onSelectTourGuide('full-crew')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                      selectedTourGuide === 'full-crew'
                        ? 'bg-[#DDAA33] text-[#1B2B20]'
                        : 'bg-[#FAF7F0] text-[#1B2B20] hover:bg-[#EFE9DB]'
                    }`}
                  >
                    {selectedTourGuide === 'full-crew' && (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {selectedTourGuide === 'full-crew'
                      ? 'Full Trio Assigned'
                      : 'Assign Full Trio'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onPlanWithXurupita || onPlanWithZe}
                  className="px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#DDAA33]"
                >
                  Book Vila Xurupita Tour
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Dual Character Portrait Cards */}
          <div className="grid md:grid-cols-2 divide-y-[1.5px] md:divide-y-0 md:divide-x-[1.5px] divide-[#1B2B20] border-b-[1.5px] border-[#1B2B20]">
            {VILA_XURUPITA_CREW.map((member) => {
              const isSelectedCard = activeCrewId === member.id;
              const isAssignedGuide = selectedTourGuide === member.id;
              const countInParty = partyCounts[member.id] || 0;

              return (
                <article
                  key={member.id}
                  onClick={() => handleSelectCrew(member.id)}
                  className={`p-4 sm:p-6 md:p-7 flex flex-col justify-between transition-colors cursor-pointer ${
                    isSelectedCard ? 'bg-[#EFE9DB]/70' : 'bg-[#FAF7F0] hover:bg-[#EFE9DB]/40'
                  }`}
                >
                  <div>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                      <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-[1.5px] border-[#1B2B20] bg-white p-1.5 flex items-center justify-center">
                        <ResilientImage
                          src={member.portrait}
                          alt={member.portraitAlt}
                          aspectClassName="aspect-[1/1]"
                          objectFit="contain"
                          className="w-full h-full object-center"
                          fallbackTitle={member.name}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84724] inline-flex items-center gap-1.5">
                          {member.id === 'nestor' ? (
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Music className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{member.speciesRole}</span>
                        </p>
                        <h4 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                          {member.name}
                        </h4>
                        <p className="mt-0.5 font-mono text-xs font-bold text-[#164E36]">
                          {member.agencyTitle}
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-[#425246]">
                          {member.partyRateLabel}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-[#1B2B20]/85 leading-relaxed">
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
                        <dt className="font-mono uppercase text-[#425246]">Tour Duty</dt>
                        <dd className="font-semibold text-[#1B2B20] text-right">
                          {member.specialty}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Interactive Actions per Character */}
                  <div
                    className="mt-5 pt-4 border-t border-dashed border-[#1B2B20]/25 flex flex-wrap items-center gap-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectCrew(member.id)}
                      aria-pressed={isSelectedCard}
                      className={`px-3 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                        isSelectedCard
                          ? 'bg-[#1B2B20] text-white'
                          : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                      }`}
                    >
                      {isSelectedCard ? 'Exploring Guide' : `Explore ${member.name}`}
                    </button>

                    {onSelectTourGuide && (
                      <button
                        type="button"
                        aria-pressed={isAssignedGuide}
                        onClick={() => onSelectTourGuide(member.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                          isAssignedGuide
                            ? 'bg-[#B84724] text-white'
                            : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                        }`}
                      >
                        <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {isAssignedGuide ? 'Selected Guide' : 'Set as Guide'}
                      </button>
                    )}

                    {onAddCrewToParty && (
                      <button
                        type="button"
                        onClick={() => onAddCrewToParty(member.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                          countInParty > 0
                            ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                            : 'bg-[#DDAA33] text-[#1B2B20] hover:bg-[#E8BA4A]'
                        }`}
                      >
                        <UserPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {countInParty > 0
                          ? `In Party (${countInParty}x) · +1`
                          : `Add ${member.name} (-12%)`}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Guide Studio: Route Walk & Chat with Nestor / Pedrao */}
          <div className="bg-[#164E36] text-[#F8F5EE] p-4 sm:p-6 md:p-8 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left: Interactive Guided Walk Stops */}
            <div className="lg:col-span-7 space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/20">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33]">
                    Interactive Neighborhood Walk · Led by {activeCrew.name}
                  </p>
                  <h4 className="font-display text-2xl font-bold text-white leading-tight">
                    {activeCrew.name}&rsquo;s Vila Xurupita Route Stops
                  </h4>
                </div>
                <div
                  role="tablist"
                  aria-label="Switch Vila Xurupita tour guide"
                  className="inline-flex border border-white/30 bg-[#103A28]"
                >
                  {VILA_XURUPITA_CREW.map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      role="tab"
                      aria-selected={activeCrewId === member.id}
                      onClick={() => handleSelectCrew(member.id)}
                      className={`px-3 py-1.5 min-h-[38px] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeCrewId === member.id
                          ? 'bg-[#DDAA33] text-[#1B2B20]'
                          : 'text-[#F8F5EE] hover:bg-[#1B2B20]'
                      }`}
                    >
                      {member.name}
                    </button>
                  ))}
                </div>
              </div>

              <div
                role="tablist"
                aria-label={`${activeCrew.name} tour stops`}
                className="grid sm:grid-cols-3 gap-2"
              >
                {activeCrew.guidedStops.map((stop, idx) => {
                  const isActive = idx === activeStopIndex;
                  return (
                    <button
                      key={stop.stopName}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStopIndex(idx)}
                      className={`px-3 py-2.5 min-h-[44px] text-left border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                        isActive
                          ? 'bg-[#DDAA33] text-[#1B2B20] border-[#1B2B20]'
                          : 'bg-[#103A28] text-[#F8F5EE] border-white/25 hover:bg-[#1B2B20]'
                      }`}
                    >
                      <span className="block font-mono text-[10px] font-bold uppercase tabular-nums">
                        Stop 0{idx + 1} · {stop.time}
                      </span>
                      <span className="block text-xs font-semibold leading-snug mt-0.5 truncate">
                        {stop.stopName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#103A28] border border-white/25 p-5 space-y-2.5">
                <p className="font-mono text-[11px] font-bold text-[#DDAA33] inline-flex items-center gap-1.5 tabular-nums">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {activeStop.time} · Stop 0{activeStopIndex + 1} of{' '}
                    {activeCrew.guidedStops.length}
                  </span>
                </p>
                <h5 className="font-display text-xl md:text-2xl font-bold text-white leading-snug">
                  {activeStop.stopName}
                </h5>
                <p className="text-sm text-[#F8F5EE]/95 leading-relaxed">
                  {activeStop.description}
                </p>
                <p className="pt-3 border-t border-white/15 text-xs text-[#EFE9DB]">
                  <strong className="font-semibold text-[#DDAA33]">
                    {activeCrew.name}&rsquo;s guide tip:
                  </strong>{' '}
                  {activeStop.tip}
                </p>
              </div>
            </div>

            {/* Right: Interactive Ask Nestor / Pedrao Q&A */}
            <div className="lg:col-span-5 space-y-4 min-w-0">
              <div className="pb-3 border-b border-white/20">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] inline-flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Ask {activeCrew.name} Directly
                </p>
                <h4 className="font-display text-2xl font-bold text-white leading-tight mt-0.5">
                  Neighborhood Q&amp;A
                </h4>
              </div>

              <div className="space-y-2">
                {activeCrew.dialoguePrompts.map((item, idx) => {
                  const isActive = idx === activePromptIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePromptIndex(idx)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-3.5 py-2.5 min-h-[44px] border text-xs font-medium leading-snug transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                        isActive
                          ? 'bg-[#FAF7F0] text-[#1B2B20] border-[#1B2B20] font-bold'
                          : 'bg-[#103A28] text-[#F8F5EE] border-white/25 hover:bg-[#1B2B20]'
                      }`}
                    >
                      {item.question}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FAF7F0] text-[#1B2B20] border-[1.5px] border-[#1B2B20] p-4 space-y-2">
                <div className="flex items-center gap-3">
                  <img
                    src={activeCrew.portrait}
                    alt={activeCrew.name}
                    className="w-11 h-11 object-contain object-center border border-[#1B2B20] bg-white p-0.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84724]">
                      {activeCrew.name} Replies
                    </p>
                    <p className="font-mono text-[10px] text-[#425246] truncate">
                      {activeCrew.agencyTitle}
                    </p>
                  </div>
                </div>
                <blockquote className="text-sm italic text-[#1B2B20] leading-relaxed pt-1">
                  {activePrompt.answer}
                </blockquote>
              </div>
            </div>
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
