import { useState } from 'react';
import {
  Anchor,
  Building2,
  Check,
  Coffee,
  Compass,
  Gem,
  Landmark,
  MessageSquare,
  Newspaper,
  Scale,
  ShieldAlert,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  MixedPartyCounts,
  ROCHA_VAZ_ASSOCIATE_PROFILE,
  ROCHA_VAZ_BUSINESSES,
  ROCHA_VAZ_IMAGES,
  RochaVazBusinessId,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface RochaVazSectionProps {
  currency: 'USD' | 'BRL';
  selectedBusinessId: RochaVazBusinessId | 'none';
  onSelectBusiness: (id: RochaVazBusinessId | 'none') => void;
  onApplyBusinessToBooking: (id: RochaVazBusinessId) => void;
  partyCounts: MixedPartyCounts;
  onAddRochaVazToParty: () => void;
  onAskZeAboutRochaVaz: () => void;
}

const BUSINESS_ICONS: Record<RochaVazBusinessId, typeof Landmark> = {
  anacozeca: Scale,
  'banco-rocha-vaz': Landmark,
  'iate-clube': Anchor,
  'construtora-mansao': Building2,
  'fazendas-cafe': Coffee,
  'joalheria-galerias': Gem,
  'imprensa-tele-vaz': Newspaper,
};

export function RochaVazSection({
  currency,
  selectedBusinessId,
  onSelectBusiness,
  onApplyBusinessToBooking,
  partyCounts,
  onAddRochaVazToParty,
  onAskZeAboutRochaVaz,
}: RochaVazSectionProps) {
  const [inspectedId, setInspectedId] = useState<RochaVazBusinessId>(
    selectedBusinessId !== 'none' ? selectedBusinessId : ROCHA_VAZ_BUSINESSES[0].id
  );
  const [portraitMode, setPortraitMode] = useState<'formal' | 'audit'>('formal');

  const inspectedBusiness =
    ROCHA_VAZ_BUSINESSES.find((b) => b.id === inspectedId) || ROCHA_VAZ_BUSINESSES[0];
  const isApplied = selectedBusinessId === inspectedBusiness.id;
  const rochaPartyCount = partyCounts['rocha-vaz'] || 0;
  const formatAddon = (usd: number) =>
    usd === 0
      ? 'Included ($0 Courtesy)'
      : currency === 'USD'
        ? `+$${usd.toLocaleString('en-US')} USD`
        : `+R$ ${Math.round(usd * 5.62).toLocaleString('en-US')}`;

  return (
    <section
      id="rocha-vaz"
      className="py-16 md:py-20 bg-[#EFE9DB] border-t-[1.5px] border-[#1B2B20]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
              02B · Senior Business Associate &amp; Capital Conglomerate
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance]">
              Senhor Rocha Vaz &amp; Holdings
            </h2>
            <p className="mt-4 text-base text-[#1B2B20]/85 leading-relaxed">
              {ROCHA_VAZ_ASSOCIATE_PROFILE.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onAskZeAboutRochaVaz}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-white hover:bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#164E36]" aria-hidden="true" />
              Ask Ze About Rocha Vaz
            </button>
            <button
              type="button"
              onClick={onAddRochaVazToParty}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-[0.06em] border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer ${
                rochaPartyCount > 0
                  ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                  : 'bg-[#DDAA33] text-[#1B2B20] hover:bg-[#E8BA4A]'
              }`}
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              {rochaPartyCount > 0
                ? `In Party (${rochaPartyCount}x) · +1`
                : 'Add Sr. Rocha Vaz to Party'}
            </button>
          </div>
        </div>

        {/* Main Broadsheet Grid: Portrait & Estate Cast + Interactive 7 Comic Businesses Explorer */}
        <div className="grid lg:grid-cols-12 border-[1.5px] border-[#1B2B20] bg-white items-stretch">
          {/* Left 5 Columns: Associate Portrait Switcher & Estate Vitals */}
          <div className="lg:col-span-5 bg-[#FAF7F0] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] flex flex-col justify-between min-w-0">
            <div>
              <div className="px-4 py-3 bg-[#EFE9DB] border-b-[1.5px] border-[#1B2B20] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#1B2B20]">
                  Associate Portrait File
                </span>
                <div
                  role="tablist"
                  aria-label="Rocha Vaz mood view"
                  className="inline-flex border border-[#1B2B20] bg-white"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={portraitMode === 'formal'}
                    onClick={() => setPortraitMode('formal')}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      portraitMode === 'formal'
                        ? 'bg-[#164E36] text-white'
                        : 'text-[#1B2B20] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    Host Mood
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={portraitMode === 'audit'}
                    onClick={() => setPortraitMode('audit')}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      portraitMode === 'audit'
                        ? 'bg-[#B84724] text-white'
                        : 'text-[#1B2B20] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    ANACOZECA Audit
                  </button>
                </div>
              </div>

              <div className="p-5 bg-white border-b-[1.5px] border-[#1B2B20] flex flex-col items-center">
                <div className="w-full max-w-[270px] h-[250px] flex items-center justify-center bg-white border border-[#1B2B20]/20 p-2">
                  <ResilientImage
                    src={
                      portraitMode === 'formal'
                        ? ROCHA_VAZ_IMAGES.formalCutout
                        : ROCHA_VAZ_IMAGES.parlorStern
                    }
                    alt={
                      portraitMode === 'formal'
                        ? 'Senhor Rocha Vaz in black frock coat, magenta waistcoat, red bow tie, glasses perched on orange bill, and walking cane'
                        : 'Senhor Rocha Vaz sternly auditing ledgers in his parlor during an ANACOZECA inspection'
                    }
                    aspectClassName="aspect-[1/1]"
                    objectFit="contain"
                    className="w-full h-full object-center"
                    fallbackTitle="Senhor Rocha Vaz"
                  />
                </div>
                <p className="mt-3 font-mono text-[11px] font-bold text-[#164E36] text-center">
                  {portraitMode === 'formal'
                    ? 'Patron State: Cash Verified · Guests Welcomed'
                    : 'ANACOZECA Alert: Zero-Stress IOUs Rejected!'}
                </p>
              </div>

              <div className="p-4 sm:p-6 space-y-3 text-xs">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724]">
                  Corporate &amp; Family Dossier
                </p>
                <dl className="divide-y divide-[#1B2B20]/15">
                  <div className="py-2.5 flex flex-wrap justify-between gap-2">
                    <dt className="font-mono text-[#425246]">Title</dt>
                    <dd className="font-semibold text-[#1B2B20] text-right">
                      {ROCHA_VAZ_ASSOCIATE_PROFILE.aliases}
                    </dd>
                  </div>
                  <div className="py-2.5 flex flex-wrap justify-between gap-2">
                    <dt className="font-mono text-[#425246]">Family Connection</dt>
                    <dd className="font-semibold text-[#1B2B20] text-right">
                      {ROCHA_VAZ_ASSOCIATE_PROFILE.familyRelation}
                    </dd>
                  </div>
                  <div className="py-2.5 flex flex-wrap justify-between gap-2">
                    <dt className="font-mono text-[#425246]">Residence</dt>
                    <dd className="font-semibold text-[#1B2B20] text-right">
                      {ROCHA_VAZ_ASSOCIATE_PROFILE.estateAddress}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Classic Miniposter Strip */}
            <div className="border-t-[1.5px] border-[#1B2B20] bg-[#1B2B20] text-[#F8F5EE] p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 overflow-hidden border border-[#DDAA33] bg-[#EFE9DB]">
                  <ResilientImage
                    src={ROCHA_VAZ_IMAGES.miniposterGroup}
                    alt="Vintage Disney Miniposter featuring Rosinha Vaz, guard dog Atila, and Senhor Rocha Vaz from Ze Carioca #2068"
                    aspectClassName="aspect-[4/3]"
                    objectFit="contain"
                    className="w-full max-h-[160px] bg-[#EFE9DB]"
                    fallbackTitle="Rosinha, Atila & Rocha Vaz"
                  />
                </div>
                <div className="sm:col-span-6 min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#DDAA33]">
                    Minipôster · Zé Carioca #2068
                  </p>
                  <p className="font-display text-xl font-bold text-white leading-tight mt-0.5">
                    Rosinha, Átila &amp; Rocha Vaz
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#EFE9DB]/85 leading-relaxed">
                    VIP itinerary vouchers guarantee butler Alberto opens the iron gates with Átila firmly on parade duty.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Interactive 7 Comic Businesses Directory */}
          <div className="lg:col-span-7 p-4 sm:p-6 md:p-8 flex flex-col justify-between bg-white min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1B2B20]/20">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724]">
                    Mined Comic Portfolio · {ROCHA_VAZ_BUSINESSES.length} Holdings
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                    Businesses Backing Your Rio &amp; Mexico Journey
                  </h3>
                </div>
                {selectedBusinessId !== 'none' && (
                  <button
                    type="button"
                    onClick={() => onSelectBusiness('none')}
                    className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B84724] bg-[#FAF7F0] hover:bg-[#EFE9DB] border border-[#1B2B20] cursor-pointer"
                  >
                    Clear Corporate Tie-In
                  </button>
                )}
              </div>

              {/* 7 Business Holding Selector Grid */}
              <div
                role="tablist"
                aria-label="Senhor Rocha Vaz comic businesses"
                className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2"
              >
                {ROCHA_VAZ_BUSINESSES.map((biz) => {
                  const Icon = BUSINESS_ICONS[biz.id];
                  const isInspected = inspectedBusiness.id === biz.id;
                  const isBookedPerk = selectedBusinessId === biz.id;
                  return (
                    <button
                      key={biz.id}
                      type="button"
                      role="tab"
                      aria-selected={isInspected}
                      onClick={() => {
                        setInspectedId(biz.id);
                        if (biz.id === 'anacozeca') {
                          setPortraitMode('audit');
                        }
                      }}
                      className={`p-3 min-h-[58px] text-left border-[1.5px] transition-colors cursor-pointer flex items-start gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                        isInspected
                          ? 'bg-[#164E36] text-white border-[#1B2B20]'
                          : isBookedPerk
                            ? 'bg-[#EAF4EE] text-[#1B2B20] border-[#164E36]'
                            : 'bg-[#FAF7F0] text-[#1B2B20] border-[#1B2B20]/45 hover:bg-[#EFE9DB]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isInspected ? 'text-[#DDAA33]' : 'text-[#B84724]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] font-bold uppercase leading-tight truncate">
                          {biz.shortLabel}
                        </span>
                        <span
                          className={`block text-[11px] leading-tight mt-0.5 ${
                            isInspected ? 'text-[#DDAA33]' : 'text-[#164E36] font-semibold'
                          }`}
                        >
                          {isBookedPerk ? 'Active on Pass' : formatAddon(biz.addonUsd)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Business Holding Spotlight Dossier */}
              <div className="mt-5 border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#1B2B20]/20">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#B84724]">
                      {inspectedBusiness.sector}
                    </p>
                    <h4 className="font-display text-2xl font-bold text-[#1B2B20] leading-snug mt-0.5">
                      {inspectedBusiness.name}
                    </h4>
                    <p className="font-mono text-[10px] text-[#425246] mt-1">
                      Comic Archive: {inspectedBusiness.comicSource}
                    </p>
                  </div>

                  <span className="px-3 py-1.5 font-mono text-xs font-bold bg-[#1B2B20] text-[#DDAA33] border border-[#1B2B20] tabular-nums shrink-0">
                    {formatAddon(inspectedBusiness.addonUsd)}
                  </span>
                </div>

                <p className="text-sm text-[#1B2B20]/90 leading-relaxed">
                  {inspectedBusiness.summary}
                </p>

                <div className="bg-white border border-[#1B2B20] p-3.5 space-y-1.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#164E36] inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    Traveler Perk · {inspectedBusiness.agencyPerkTitle}
                  </p>
                  <p className="text-xs text-[#1B2B20]/85 leading-relaxed">
                    {inspectedBusiness.agencyPerkDetail}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 pt-1 text-xs text-[#425246]">
                  <ShieldAlert className="w-4 h-4 text-[#B84724] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="italic">{inspectedBusiness.zeWarningNote}</p>
                </div>

                <div className="pt-3 border-t border-dashed border-[#1B2B20]/25 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectBusiness(isApplied ? 'none' : inspectedBusiness.id)
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer ${
                      isApplied
                        ? 'bg-[#164E36] text-white'
                        : 'bg-[#DDAA33] text-[#1B2B20] hover:bg-[#E8BA4A]'
                    }`}
                  >
                    {isApplied && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    {isApplied ? 'Selected on Boarding Pass' : 'Attach This Holding Perk'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onApplyBusinessToBooking(inspectedBusiness.id)}
                    className="px-4 py-2.5 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider text-white bg-[#1B2B20] hover:bg-[#2F4435] border-[1.5px] border-[#1B2B20] transition-colors cursor-pointer"
                  >
                    Apply &amp; Jump to Trip Builder
                  </button>
                </div>
              </div>
            </div>

            {/* Alto Rio Estate Allies Strip */}
            <div className="mt-6 pt-5 border-t border-[#1B2B20]/20">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#425246] mb-3 inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#B84724]" aria-hidden="true" />
                Alto Rio Estate Roster &amp; São Paulo Ties
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {ROCHA_VAZ_ASSOCIATE_PROFILE.householdAllies.map((ally) => (
                  <div
                    key={ally.name}
                    className="bg-[#FAF7F0] border border-[#1B2B20]/40 p-3 text-xs"
                  >
                    <p className="font-semibold text-[#1B2B20]">
                      {ally.name}{' '}
                      <span className="font-mono text-[10px] text-[#B84724]">
                        · {ally.role}
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] text-[#425246] leading-snug">
                      {ally.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
