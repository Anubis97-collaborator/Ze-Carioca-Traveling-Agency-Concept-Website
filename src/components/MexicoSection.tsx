import { useState } from 'react';
import {
  BedDouble,
  Binoculars,
  Check,
  Compass,
  Landmark,
  Sparkles,
  Trees,
  Utensils,
} from 'lucide-react';
import {
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_DESTINATIONS,
  MEXICO_WINGS_META,
  MexicoCategory,
  MexicoPaymentMethodId,
  YUCATAN_ACTIVITIES,
  YUCATAN_LODGES,
} from '../data/travelData';
import { MexicoExplorerSubsections } from './MexicoExplorerSubsections';
import { PanchitoBioBlock } from './PanchitoBioBlock';
import { ResilientImage } from './ResilientImage';
import { ZeMexicoSurchargeLedger } from './ZeMexicoSurchargeLedger';

interface MexicoSectionProps {
  selectedMexicoId: string;
  onSelectMexicoDestination: (id: string) => void;
  selectedDuckburgGuest: DuckburgGuestId;
  onSelectDuckburgGuest: (id: DuckburgGuestId) => void;
  selectedYucatanLodgeId: string;
  onSelectYucatanLodge: (lodgeId: string) => void;
  yucatanNights: number;
  onYucatanNightsChange: (nights: number) => void;
  selectedYucatanActivityIds: string[];
  onToggleYucatanActivity: (activityId: string) => void;
  selectedBirdFeeIds: string[];
  onToggleBirdFee: (id: string) => void;
  onSelectAllBirdFees: () => void;
  onResetBirdFees: () => void;
  selectedMexicoHotelId: string;
  onSelectMexicoHotel: (hotelId: string) => void;
  mexicoHotelNights: number;
  onMexicoHotelNightsChange: (nights: number) => void;
  mexicoPaymentMethodId: MexicoPaymentMethodId;
  onSelectMexicoPaymentMethod: (methodId: MexicoPaymentMethodId) => void;
  onApplyMexicoHotelToBooking: () => void;
}

export function MexicoSection({
  selectedMexicoId,
  onSelectMexicoDestination,
  selectedDuckburgGuest,
  onSelectDuckburgGuest,
  selectedYucatanLodgeId,
  onSelectYucatanLodge,
  yucatanNights,
  onYucatanNightsChange,
  selectedYucatanActivityIds,
  onToggleYucatanActivity,
  selectedBirdFeeIds,
  onToggleBirdFee,
  onSelectAllBirdFees,
  onResetBirdFees,
  selectedMexicoHotelId,
  onSelectMexicoHotel,
  mexicoHotelNights,
  onMexicoHotelNightsChange,
  mexicoPaymentMethodId,
  onSelectMexicoPaymentMethod,
  onApplyMexicoHotelToBooking,
}: MexicoSectionProps) {
  const [filterCategory, setFilterCategory] = useState<MexicoCategory>('all');
  const [mexicoCurrency, setMexicoCurrency] = useState<'USD' | 'MXN'>('USD');

  const visibleWings =
    filterCategory === 'all'
      ? MEXICO_WINGS_META
      : MEXICO_WINGS_META.filter((wing) => wing.id === filterCategory);

  const activeBirdFees = MEXICO_BIRD_SURCHARGES.filter((fee) =>
    selectedBirdFeeIds.includes(fee.id)
  );
  const activeGuestProfile =
    DUCKBURG_GUEST_PROFILES.find((p) => p.id === selectedDuckburgGuest) ||
    DUCKBURG_GUEST_PROFILES[0];

  const birdFeeTotalUsd = activeGuestProfile.birdTariffsWaived
    ? 0
    : activeBirdFees.reduce((sum, fee) => sum + fee.feeUsd, 0);
  const birdFeeTotalMxn = activeGuestProfile.birdTariffsWaived
    ? 0
    : activeBirdFees.reduce((sum, fee) => sum + fee.feeMxn, 0);

  const guestExclusiveUsd = activeGuestProfile.exclusiveFees.reduce(
    (sum, f) => sum + f.feeUsd,
    0
  );
  const guestExclusiveMxn = activeGuestProfile.exclusiveFees.reduce(
    (sum, f) => sum + f.feeMxn,
    0
  );

  const activeYucatanLodge =
    YUCATAN_LODGES.find((lodge) => lodge.id === selectedYucatanLodgeId) ||
    YUCATAN_LODGES[0];
  const yucatanStayUsd = activeYucatanLodge.nightlyUsd * yucatanNights;
  const yucatanStayMxn = activeYucatanLodge.nightlyMxn * yucatanNights;

  const activeYucatanActivities = YUCATAN_ACTIVITIES.filter((act) =>
    selectedYucatanActivityIds.includes(act.id)
  );
  const yucatanActivitiesUsd = activeYucatanActivities.reduce(
    (sum, act) => sum + act.priceUsd,
    0
  );
  const yucatanActivitiesMxn = activeYucatanActivities.reduce(
    (sum, act) => sum + act.priceMxn,
    0
  );

  const selectedMayanRoute =
    MEXICO_DESTINATIONS.find(
      (d) => d.id === selectedMexicoId && d.category === 'yucatan-mayan'
    ) ||
    MEXICO_DESTINATIONS.find((d) => d.category === 'yucatan-mayan') ||
    MEXICO_DESTINATIONS[4];

  const formatMoney = (usd: number, mxn: number) =>
    mexicoCurrency === 'USD'
      ? `$${Math.abs(usd).toLocaleString('en-US')}`
      : `MX$ ${Math.abs(mxn).toLocaleString('en-US')}`;

  const computePackageTotal = (baseUsd: number, baseMxn: number) => {
    const subtotalUsd = baseUsd + birdFeeTotalUsd + guestExclusiveUsd;
    const subtotalMxn = baseMxn + birdFeeTotalMxn + guestExclusiveMxn;
    const adjustmentUsd = Math.round(subtotalUsd * activeGuestProfile.zeMarkupRate);
    const adjustmentMxn = Math.round(subtotalMxn * activeGuestProfile.zeMarkupRate);
    return {
      totalUsd: subtotalUsd + adjustmentUsd,
      totalMxn: subtotalMxn + adjustmentMxn,
      deltaUsd: birdFeeTotalUsd + guestExclusiveUsd + adjustmentUsd,
      deltaMxn: birdFeeTotalMxn + guestExclusiveMxn + adjustmentMxn,
    };
  };

  const renderWingIcon = (wingId: 'colonial' | 'aztec-cdmx' | 'yucatan-mayan') => {
    if (wingId === 'colonial') {
      return <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
    if (wingId === 'aztec-cdmx') {
      return <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
    return <Trees className="w-4 h-4 shrink-0" aria-hidden="true" />;
  };

  return (
    <section id="mexico" className="py-20 bg-white border-t border-[#E2E7E1]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Synchronized Panchito Pistoles Profile Dossier, Wardrobe, Lifestyle & Lineage */}
        <PanchitoBioBlock
          onPlanWithPanchito={() =>
            onSelectMexicoDestination(selectedMexicoId || MEXICO_DESTINATIONS[0].id)
          }
        />

        {/* 3-Wing Mexico Routes Toolbar */}
        <div className="mt-16 pt-16 border-t border-[#E2E7E1]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#A63A24] mb-2">
                05. Three Distinct Wings of Mexico · 1940s Real Photo &amp; Heritage Archives
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
                Spanish Colonial, Aztec CDMX &amp; Yucatan Mayan Expeditions
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-[#4B5B53] leading-relaxed">
                Explore Mexico through three distinct cultural pillars—coastal and highland Spanish colonial heritage, ancient Aztec landmarks in Mexico City, and deep Yucatan rainforest expeditions to Mayan cities with jungle lodges, cenote swims, and Ze Carioca&rsquo;s Duckburg billing for Donald &amp; Scrooge.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter Mexico wings"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F1] border border-[#E2E7E1] rounded-lg"
              >
                {(
                  [
                    { id: 'all', label: 'All 3 Wings' },
                    { id: 'colonial', label: '01. Spanish Colonial' },
                    { id: 'aztec-cdmx', label: '02. Aztec & CDMX' },
                    { id: 'yucatan-mayan', label: '03. Yucatan Mayan' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterCategory(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63A24] ${
                      filterCategory === tab.id
                        ? 'bg-white text-[#13221C] shadow-sm'
                        : 'text-[#4B5B53] hover:text-[#13221C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Mexico currency"
                className="flex items-center gap-1 p-1 bg-[#F2F4F1] border border-[#E2E7E1] rounded-lg"
              >
                {(['USD', 'MXN'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setMexicoCurrency(unit)}
                    className={`px-3 py-1.5 font-mono text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63A24] ${
                      mexicoCurrency === unit
                        ? 'bg-[#13221C] text-white'
                        : 'text-[#4B5B53] hover:text-[#13221C]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Separate Mexico Wings */}
          <div className="space-y-14">
            {visibleWings.map((wing) => {
              const wingDestinations = MEXICO_DESTINATIONS.filter(
                (dest) => dest.category === wing.id
              );

              return (
                <div
                  key={wing.id}
                  className="bg-[#FAF9F6] border border-[#E2E7E1] rounded-2xl p-6 md:p-8"
                >
                  {/* Wing Header & Curatorial Pillar Summary */}
                  <div className="grid lg:grid-cols-12 gap-6 pb-8 border-b border-[#E2E7E1] items-start">
                    <div className="lg:col-span-7">
                      <p
                        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider mb-2"
                        style={{ color: wing.accentHex }}
                      >
                        {renderWingIcon(wing.id)}
                        {wing.number} · {wing.eraNote}
                      </p>
                      <h4 className="font-display text-2xl md:text-3xl font-semibold text-[#13221C] tracking-tight">
                        {wing.title}
                      </h4>
                      <p className="mt-2.5 text-sm md:text-base text-[#4B5B53] leading-relaxed">
                        {wing.subtitle}
                      </p>
                    </div>

                    <div className="lg:col-span-5 bg-white border border-[#E2E7E1] rounded-xl p-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5B53] mb-2">
                        Wing Highlights &amp; Stay Standard
                      </p>
                      <ul className="space-y-2 text-xs text-[#354A40]">
                        {wing.signatureActivities.map((act) => (
                          <li key={act} className="flex items-start gap-2">
                            <Check
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{ color: wing.accentHex }}
                              aria-hidden="true"
                            />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 pt-3 border-t border-[#E2E7E1] text-xs text-[#13221C]">
                        <strong className="font-semibold">Lodging:</strong> {wing.lodgingNote}
                      </p>
                    </div>
                  </div>

                  {/* Wing Destination Routes Grid */}
                  <div className="mt-8 grid md:grid-cols-2 gap-8">
                    {wingDestinations.map((dest) => {
                      const isSelected = selectedMexicoId === dest.id;
                      const pricing = computePackageTotal(dest.priceUsd, dest.priceMxn);

                      return (
                        <article
                          key={dest.id}
                          className={`bg-white rounded-xl overflow-hidden flex flex-col justify-between transition-colors border ${
                            isSelected
                              ? 'border-[#A63A24] ring-1 ring-[#A63A24]/30'
                              : 'border-[#E2E7E1] hover:border-[#A63A24]/50'
                          }`}
                        >
                          <div>
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9EEEA] border-b border-[#E2E7E1]">
                              <ResilientImage
                                src={dest.image}
                                fallbackSrc={dest.imageFallback}
                                alt={dest.imageAlt}
                                aspectClassName="aspect-[16/10]"
                                className="w-full h-full object-cover"
                                fallbackTitle={dest.title}
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 py-3.5">
                                <p className="font-mono text-[11px] text-[#FFE066] truncate">
                                  {dest.archiveCaption}
                                </p>
                                <p className="font-mono text-xs text-white/90 truncate mt-0.5">
                                  {dest.transportMode}
                                </p>
                              </div>
                            </div>

                            <div className="p-6 md:p-7">
                              <div className="flex items-center justify-between gap-3 text-xs text-[#4B5B53] pb-3 border-b border-[#E2E7E1]">
                                <span className="font-mono font-medium text-[#13221C] tabular-nums">
                                  {dest.code} · {dest.durationDays} Days
                                </span>
                                <span className="truncate">{dest.region}</span>
                              </div>

                              <p
                                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium italic"
                                style={{ color: wing.accentHex }}
                              >
                                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                {dest.filmScene}
                              </p>

                              <h5 className="mt-2 font-display text-2xl font-semibold text-[#13221C] leading-snug">
                                {dest.title}
                              </h5>
                              <p className="mt-2.5 text-sm text-[#4B5B53] leading-relaxed">
                                {dest.summary}
                              </p>

                              <ul className="mt-5 space-y-2.5 text-sm text-[#354A40]">
                                {dest.highlights.map((item) => (
                                  <li key={item} className="flex items-start gap-2.5">
                                    <Check
                                      className="w-4 h-4 shrink-0 mt-0.5"
                                      style={{ color: wing.accentHex }}
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>

                              {/* Wildlife, Food & Hotel Snapshot */}
                              <dl className="mt-5 pt-4 border-t border-[#E2E7E1] space-y-2 text-xs">
                                <div className="flex items-start gap-2 text-[#354A40]">
                                  <dt className="inline-flex items-center gap-1.5 font-semibold text-[#0E6F4E] shrink-0">
                                    <Binoculars className="w-3.5 h-3.5" aria-hidden="true" />
                                    Wildlife:
                                  </dt>
                                  <dd>{dest.wildlifeHighlight}</dd>
                                </div>
                                <div className="flex items-start gap-2 text-[#354A40]">
                                  <dt className="inline-flex items-center gap-1.5 font-semibold text-[#A63A24] shrink-0">
                                    <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                                    Food:
                                  </dt>
                                  <dd>{dest.foodHighlight}</dd>
                                </div>
                                <div className="flex items-start gap-2 text-[#354A40]">
                                  <dt className="inline-flex items-center gap-1.5 font-semibold text-[#13221C] shrink-0">
                                    <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
                                    Stay:
                                  </dt>
                                  <dd>{dest.recommendedHotel}</dd>
                                </div>
                              </dl>
                            </div>
                          </div>

                          <div className="px-6 md:px-7 py-5 bg-[#FAF9F6] border-t border-[#E2E7E1] flex items-center justify-between gap-4">
                            <div>
                              <span className="block text-[11px] text-[#4B5B53] tabular-nums">
                                Base {formatMoney(dest.priceUsd, dest.priceMxn)}{' '}
                                {pricing.deltaUsd > 0 && (
                                  <span className="text-[#136930] font-semibold">
                                    + {formatMoney(pricing.deltaUsd, pricing.deltaMxn)} Ze ({activeGuestProfile.shortLabel})
                                  </span>
                                )}
                                {pricing.deltaUsd < 0 && (
                                  <span className="text-[#0E6F4E] font-semibold">
                                    &minus; {formatMoney(pricing.deltaUsd, pricing.deltaMxn)} ({activeGuestProfile.shortLabel})
                                  </span>
                                )}
                              </span>
                              <span className="font-mono text-2xl font-semibold text-[#13221C] tabular-nums">
                                {formatMoney(pricing.totalUsd, pricing.totalMxn)}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onSelectMexicoDestination(dest.id)}
                              className={`px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A63A24] ${
                                isSelected
                                  ? 'bg-[#A63A24] text-white hover:bg-[#8A2F1C]'
                                  : 'bg-[#13221C] text-white hover:bg-[#243930]'
                              }`}
                            >
                              {isSelected ? 'Selected for Booking' : 'Select Route'}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* WING 03 EXCLUSIVE DEEP-DIVE: Yucatan Jungle Hotels, Eco-Lodges & Activities */}
                  {wing.id === 'yucatan-mayan' && (
                    <div className="mt-10 pt-8 border-t border-[#D4DCD5] space-y-10">
                      {/* 3A: Yucatan Mayan Jungle Hotels & Eco-Lodges */}
                      <div>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                          <div>
                            <p className="text-xs font-medium text-[#0E6F4E] mb-1">
                              Wing 03 Lodging · Yucatan Rainforest Hotels &amp; Rustic Eco-Lodges
                            </p>
                            <h5 className="font-display text-xl md:text-2xl font-semibold text-[#13221C]">
                              Choose Your Mayan Jungle Hotel or Canopy Rest House
                            </h5>
                          </div>

                          <div className="flex items-center gap-2 bg-white border border-[#E2E7E1] rounded-lg px-3 py-1.5 self-start md:self-auto">
                            <span className="text-xs font-medium text-[#4B5B53]">
                              Jungle Nights:
                            </span>
                            <button
                              type="button"
                              aria-label="Decrease Yucatan nights"
                              onClick={() =>
                                onYucatanNightsChange(Math.max(2, yucatanNights - 1))
                              }
                              className="w-7 h-7 flex items-center justify-center rounded border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] text-sm font-semibold text-[#13221C] cursor-pointer"
                            >
                              -
                            </button>
                            <span className="font-mono text-sm font-semibold text-[#13221C] tabular-nums min-w-[3.5rem] text-center">
                              {yucatanNights} Nights
                            </span>
                            <button
                              type="button"
                              aria-label="Increase Yucatan nights"
                              onClick={() =>
                                onYucatanNightsChange(Math.min(10, yucatanNights + 1))
                              }
                              className="w-7 h-7 flex items-center justify-center rounded border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] text-sm font-semibold text-[#13221C] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                          {YUCATAN_LODGES.map((lodge) => {
                            const isLodgeSelected = activeYucatanLodge.id === lodge.id;
                            return (
                              <article
                                key={lodge.id}
                                className={`bg-white rounded-xl overflow-hidden flex flex-col justify-between border transition-colors ${
                                  isLodgeSelected
                                    ? 'border-[#0E6F4E] ring-1 ring-[#0E6F4E]/30'
                                    : 'border-[#E2E7E1] hover:border-[#0E6F4E]/50'
                                }`}
                              >
                                <div>
                                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EEEA] border-b border-[#E2E7E1]">
                                    <ResilientImage
                                      src={lodge.image}
                                      alt={lodge.imageAlt}
                                      aspectClassName="aspect-[4/3]"
                                      className="w-full h-full object-cover"
                                      fallbackTitle={lodge.name}
                                    />
                                  </div>

                                  <div className="p-5">
                                    <div className="flex items-center justify-between gap-2 text-xs text-[#4B5B53] pb-2.5 border-b border-[#E2E7E1]">
                                      <span className="font-semibold text-[#0E6F4E]">
                                        {lodge.tierLabel}
                                      </span>
                                      <span className="font-mono text-[#13221C] tabular-nums">
                                        {formatMoney(lodge.nightlyUsd, lodge.nightlyMxn)}/N
                                      </span>
                                    </div>
                                    <h6 className="mt-3 font-display text-lg font-semibold text-[#13221C] leading-snug">
                                      {lodge.name}
                                    </h6>
                                    <p className="mt-1 text-xs text-[#4B5B53]">
                                      {lodge.location}
                                    </p>
                                    <p className="mt-2.5 text-xs text-[#354A40] leading-relaxed">
                                      {lodge.summary}
                                    </p>

                                    <ul className="mt-3.5 space-y-1.5 text-xs text-[#354A40]">
                                      {lodge.amenities.map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                          <Check
                                            className="w-3.5 h-3.5 text-[#0E6F4E] shrink-0 mt-0.5"
                                            aria-hidden="true"
                                          />
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>

                                    <p className="mt-3 pt-2.5 border-t border-[#E2E7E1] text-[11px] italic text-[#A63A24]">
                                      {lodge.zeMarkupNote}
                                    </p>
                                  </div>
                                </div>

                                <div className="px-5 py-4 bg-[#FAF9F6] border-t border-[#E2E7E1] flex items-center justify-between gap-3">
                                  <div>
                                    <span className="block text-[11px] text-[#4B5B53] tabular-nums">
                                      {yucatanNights}-night stay
                                    </span>
                                    <span className="font-mono text-lg font-semibold text-[#13221C] tabular-nums">
                                      {formatMoney(
                                        lodge.nightlyUsd * yucatanNights,
                                        lodge.nightlyMxn * yucatanNights
                                      )}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => onSelectYucatanLodge(lodge.id)}
                                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                      isLodgeSelected
                                        ? 'bg-[#0E6F4E] text-white hover:bg-[#0A593E]'
                                        : 'bg-[#13221C] text-white hover:bg-[#243930]'
                                    }`}
                                  >
                                    {isLodgeSelected ? 'Active Lodge' : 'Select Stay'}
                                  </button>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </div>

                      {/* 3B: Interactive Yucatan Jungle & Mayan City Activities */}
                      <div className="bg-white border border-[#E2E7E1] rounded-xl p-6">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E7E1]">
                          <div>
                            <p className="text-xs font-medium text-[#0E6F4E] mb-1">
                              Wing 03 Excursions · Select Your Mayan &amp; Cenote Activities
                            </p>
                            <h5 className="font-display text-xl font-semibold text-[#13221C]">
                              Jungle Activities &amp; Dawn Pyramid Walks (Per Traveler)
                            </h5>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="block text-xs text-[#4B5B53]">
                              Selected Excursions ({activeYucatanActivities.length}/
                              {YUCATAN_ACTIVITIES.length})
                            </span>
                            <span className="font-mono text-xl font-semibold text-[#0E6F4E] tabular-nums">
                              +{formatMoney(yucatanActivitiesUsd, yucatanActivitiesMxn)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 grid md:grid-cols-2 gap-4">
                          {YUCATAN_ACTIVITIES.map((activity) => {
                            const isChecked = selectedYucatanActivityIds.includes(
                              activity.id
                            );
                            return (
                              <button
                                key={activity.id}
                                type="button"
                                role="checkbox"
                                aria-checked={isChecked}
                                onClick={() => onToggleYucatanActivity(activity.id)}
                                className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] ${
                                  isChecked
                                    ? 'bg-[#F2F8F4] border-[#0E6F4E]'
                                    : 'bg-[#FAF9F6] border-[#E2E7E1] hover:border-[#0E6F4E]/40'
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="font-mono text-[11px] text-[#4B5B53]">
                                      {activity.location} · {activity.duration}
                                    </span>
                                    <span
                                      className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                                        isChecked
                                          ? 'bg-[#0E6F4E] border-[#0E6F4E] text-white'
                                          : 'border-[#C4CEC6] text-transparent bg-white'
                                      }`}
                                    >
                                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    </span>
                                  </div>
                                  <p className="text-sm font-semibold text-[#13221C]">
                                    {activity.title}
                                  </p>
                                  <p className="mt-1 text-xs text-[#4B5B53] leading-relaxed">
                                    {activity.description}
                                  </p>
                                </div>
                                <div className="mt-3 pt-2.5 border-t border-[#E2E7E1] flex items-baseline justify-between gap-2 text-xs">
                                  <span className="text-[#4B5B53]">
                                    {isChecked ? 'Included in Yucatan quote' : 'Click to add'}
                                  </span>
                                  <span className="font-mono font-semibold text-[#0E6F4E] tabular-nums">
                                    +{formatMoney(activity.priceUsd, activity.priceMxn)}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Wing 03 Summary Action Bar */}
                        <div className="mt-6 pt-5 border-t border-[#E2E7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="text-xs text-[#4B5B53] space-y-0.5">
                            <p className="font-medium text-[#13221C]">
                              Active Stay: {activeYucatanLodge.name} ({yucatanNights}N ={' '}
                              {formatMoney(yucatanStayUsd, yucatanStayMxn)}) ·{' '}
                              {activeYucatanActivities.length} Activities
                            </p>
                            <p>
                              Traveler Pricing Tier:{' '}
                              <strong className="text-[#136930]">
                                {activeGuestProfile.name}
                              </strong>{' '}
                              ({activeGuestProfile.zeMarkupRate < 0
                                ? `${Math.round(activeGuestProfile.zeMarkupRate * 100)}% courtesy/family discount`
                                : `+${Math.round(activeGuestProfile.zeMarkupRate * 100)}% Ze tier`}
                              ) — see full ledger below or lock into booking.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectMexicoDestination(selectedMayanRoute.id)}
                            className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0E6F4E] hover:bg-[#0A593E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E]"
                          >
                            Book Yucatan Mayan Package
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Jose's Duckburg Bird-Tourist & Donald / Scrooge Surcharge Ledger */}
          <ZeMexicoSurchargeLedger
            mexicoCurrency={mexicoCurrency}
            selectedDuckburgGuest={selectedDuckburgGuest}
            onSelectDuckburgGuest={onSelectDuckburgGuest}
            selectedBirdFeeIds={selectedBirdFeeIds}
            onToggleBirdFee={onToggleBirdFee}
            onSelectAllBirdFees={onSelectAllBirdFees}
            onResetBirdFees={onResetBirdFees}
            yucatanSampleBaseUsd={selectedMayanRoute.priceUsd}
            yucatanSampleBaseMxn={selectedMayanRoute.priceMxn}
            yucatanLodgeStayUsd={yucatanStayUsd}
            yucatanLodgeStayMxn={yucatanStayMxn}
            yucatanActivitiesUsd={yucatanActivitiesUsd}
            yucatanActivitiesMxn={yucatanActivitiesMxn}
            yucatanLodgeName={activeYucatanLodge.name}
            yucatanNights={yucatanNights}
            selectedYucatanActivityCount={activeYucatanActivities.length}
          />
        </div>

        {/* 1942 El Grupo Archive, Mexico Wildlife & Food, 1940s CDMX Hotels & Zero-Surcharge Billing */}
        <MexicoExplorerSubsections
          mexicoCurrency={mexicoCurrency}
          selectedMexicoHotelId={selectedMexicoHotelId}
          onSelectMexicoHotel={onSelectMexicoHotel}
          mexicoHotelNights={mexicoHotelNights}
          onMexicoHotelNightsChange={onMexicoHotelNightsChange}
          mexicoPaymentMethodId={mexicoPaymentMethodId}
          onSelectMexicoPaymentMethod={onSelectMexicoPaymentMethod}
          onApplyMexicoHotelToBooking={onApplyMexicoHotelToBooking}
        />
      </div>
    </section>
  );
}
