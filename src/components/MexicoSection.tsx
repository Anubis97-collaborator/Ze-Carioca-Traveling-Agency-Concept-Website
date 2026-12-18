import { useEffect, useState } from 'react';
import {
  BedDouble,
  Binoculars,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Landmark,
  Music,
  Plane,
  Receipt,
  Sparkles,
  Trees,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_DESTINATIONS,
  MEXICO_WINGS_META,
  MexicoCabinId,
  MexicoCategory,
  MexicoFlightId,
  MexicoPaymentMethodId,
  YUCATAN_ACTIVITIES,
  YUCATAN_LODGES,
} from '../data/travelData';
import { FloatingSambaNotes } from './FloatingSambaNotes';
import { mariachiAudio, MariachiVariant } from '../lib/mariachiAudio';
import { sambaAudio } from '../lib/sambaAudio';
import { MexicoAirlinesSection } from './MexicoAirlinesSection';
import { MexicoExplorerSubsections } from './MexicoExplorerSubsections';
import { PanchitoBioBlock } from './PanchitoBioBlock';
import { ResilientImage } from './ResilientImage';
import { ZeMexicoSurchargeLedger } from './ZeMexicoSurchargeLedger';

interface MexicoSectionProps {
  selectedMexicoId: string;
  onSelectMexicoDestination: (id: string) => void;
  selectedFlightId: MexicoFlightId;
  onSelectFlightId: (id: MexicoFlightId) => void;
  selectedCabinId: MexicoCabinId;
  onSelectCabinId: (id: MexicoCabinId) => void;
  includeCheckedBag: boolean;
  onToggleCheckedBag: () => void;
  onApplyFlightToBooking: (flightId: MexicoFlightId, linkedDestId: string) => void;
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
  travelers: number;
  onApplyMexicoHotelToBooking: () => void;
}

export function MexicoSection({
  selectedMexicoId,
  onSelectMexicoDestination,
  selectedFlightId,
  onSelectFlightId,
  selectedCabinId,
  onSelectCabinId,
  includeCheckedBag,
  onToggleCheckedBag,
  onApplyFlightToBooking,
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
  travelers,
  onApplyMexicoHotelToBooking,
}: MexicoSectionProps) {
  const [filterCategory, setFilterCategory] = useState<MexicoCategory>('all');
  const [mexicoCurrency, setMexicoCurrency] = useState<'USD' | 'MXN'>('USD');
  const [mariachiSoundEnabled, setMariachiSoundEnabled] = useState<boolean>(false);
  const [hoveredDestId, setHoveredDestId] = useState<string | null>(null);
  const [expandedWings, setExpandedWings] = useState<
    Record<'colonial' | 'aztec-cdmx' | 'yucatan-mayan', boolean>
  >({
    colonial: true,
    'aztec-cdmx': false,
    'yucatan-mayan': false,
  });
  const [showAirlinesPanel, setShowAirlinesPanel] = useState<boolean>(true);
  const [showSurchargeLedger, setShowSurchargeLedger] = useState<boolean>(false);
  const [showExplorerArchive, setShowExplorerArchive] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      mariachiAudio.stop();
    };
  }, []);

  const handleFilterChange = (category: MexicoCategory) => {
    setFilterCategory(category);
    if (category !== 'all') {
      setExpandedWings((prev) => ({
        ...prev,
        [category]: true,
      }));
    }
  };

  const toggleWingExpanded = (wingId: 'colonial' | 'aztec-cdmx' | 'yucatan-mayan') => {
    setExpandedWings((prev) => ({
      ...prev,
      [wingId]: !prev[wingId],
    }));
  };

  const allWingsExpanded = Object.values(expandedWings).every(Boolean);

  const handleToggleAllWings = () => {
    const next = !allWingsExpanded;
    setExpandedWings({
      colonial: next,
      'aztec-cdmx': next,
      'yucatan-mayan': next,
    });
  };

  const handleToggleMariachiSound = () => {
    setMariachiSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        sambaAudio.stop();
        mariachiAudio.unlockAndChime();
        if (hoveredDestId) {
          mariachiAudio.start(hoveredDestId as MariachiVariant);
        }
      } else {
        mariachiAudio.stop();
      }
      return next;
    });
  };

  const handleDestCardEnter = (destId: string) => {
    setHoveredDestId(destId);
    if (mariachiSoundEnabled) {
      sambaAudio.stop();
      mariachiAudio.start(destId as MariachiVariant);
    }
  };

  const handleDestCardLeave = (destId: string) => {
    setHoveredDestId((current) => {
      if (current === destId) {
        mariachiAudio.stop();
        return null;
      }
      return current;
    });
  };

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
    <section id="mexico" className="py-16 md:py-20 bg-white border-t-[1.5px] border-[#1B2B20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Synchronized Panchito Pistoles Profile Dossier, Wardrobe, Lifestyle & Lineage */}
        <PanchitoBioBlock
          onPlanWithPanchito={() =>
            onSelectMexicoDestination(selectedMexicoId || MEXICO_DESTINATIONS[0].id)
          }
        />

        {/* 3-Wing Mexico Routes Toolbar */}
        <div className="mt-16 pt-16 border-t-[1.5px] border-[#1B2B20]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b-[1.5px] border-[#1B2B20] bg-[#FAF7F0] px-4 sm:px-6 py-4 sm:py-5 border-[1.5px]">
            <div className="max-w-2xl min-w-0">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
                05 · Three Distinct Wings of Mexico · 1940s Field Archives
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
                Spanish Colonial, Aztec CDMX &amp; Yucatan Mayan Expeditions
              </h3>
              <p className="mt-2.5 text-sm text-[#425246] leading-relaxed">
                Explore Mexico through three distinct cultural pillars—coastal and highland Spanish colonial heritage, ancient Aztec landmarks in Mexico City, and deep Yucatan rainforest expeditions to Mayan cities with jungle lodges, cenote swims, and Ze Carioca&rsquo;s Duckburg billing for Donald &amp; Scrooge.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div
                role="group"
                aria-label="Filter Mexico wings"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(
                  [
                    { id: 'all', label: 'All 3 Wings' },
                    { id: 'colonial', label: '01 · Spanish Colonial' },
                    { id: 'aztec-cdmx', label: '02 · Aztec & CDMX' },
                    { id: 'yucatan-mayan', label: '03 · Yucatan Mayan' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilterChange(tab.id)}
                    className={`px-3 py-2 min-h-[38px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                      filterCategory === tab.id
                        ? 'bg-[#1B2B20] text-[#F8F5EE]'
                        : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Mexico currency"
                className="flex items-center gap-1"
              >
                {(['USD', 'MXN'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setMexicoCurrency(unit)}
                    className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                      mexicoCurrency === unit
                        ? 'bg-[#B84724] text-white'
                        : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-pressed={mariachiSoundEnabled}
                onClick={handleToggleMariachiSound}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 min-h-[36px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36] ${
                  mariachiSoundEnabled
                    ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                    : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                }`}
              >
                {mariachiSoundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {mariachiSoundEnabled ? 'Maracas Sound: On' : 'Maracas Sound: Off'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleToggleAllWings}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] text-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {allWingsExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{allWingsExpanded ? 'Collapse Wings' : 'Expand All 3 Wings'}</span>
              </button>
            </div>
          </div>

          {/* Collapsible Duckburg (DBK) to Mexico Airlines */}
          <div className="mb-8 border-[1.5px] border-[#1B2B20] bg-[#FAF7F0]">
            <button
              type="button"
              aria-expanded={showAirlinesPanel}
              onClick={() => setShowAirlinesPanel((prev) => !prev)}
              className="w-full px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#EFE9DB] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20]">
                <Plane className="w-4 h-4 text-[#B84724] shrink-0" aria-hidden="true" />
                Duckburg (DBK) to Mexico Airlines, Fares &amp; On Approach Aerial Views
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#164E36]">
                {showAirlinesPanel ? 'Collapse Flights' : 'Expand Flights'}
                {showAirlinesPanel ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {showAirlinesPanel && (
              <div className="border-t-[1.5px] border-[#1B2B20] p-4 sm:p-6 bg-white">
                <MexicoAirlinesSection
                  mexicoCurrency={mexicoCurrency}
                  selectedFlightId={selectedFlightId}
                  onSelectFlightId={onSelectFlightId}
                  selectedCabinId={selectedCabinId}
                  onSelectCabinId={onSelectCabinId}
                  includeCheckedBag={includeCheckedBag}
                  onToggleCheckedBag={onToggleCheckedBag}
                  selectedDuckburgGuest={selectedDuckburgGuest}
                  onApplyFlightToBooking={onApplyFlightToBooking}
                />
              </div>
            )}
          </div>

          {/* 3 Separate Collapsible Mexico Wings */}
          <div className="space-y-6">
            {visibleWings.map((wing) => {
              const wingDestinations = MEXICO_DESTINATIONS.filter(
                (dest) => dest.category === wing.id
              );
              const isWingExpanded = expandedWings[wing.id];
              const lowestWingPrice = Math.min(
                ...wingDestinations.map((d) =>
                  mexicoCurrency === 'USD' ? d.priceUsd : d.priceMxn
                )
              );

              return (
                <div
                  key={wing.id}
                  className="bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8"
                >
                  {/* Collapsible Wing Header & Curatorial Pillar Summary */}
                  <div
                    className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                      isWingExpanded ? 'pb-6 border-b-[1.5px] border-[#1B2B20]' : ''
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] mb-1.5"
                        style={{ color: wing.accentHex }}
                      >
                        {renderWingIcon(wing.id)}
                        {wing.number} · {wing.eraNote}
                      </p>
                      <h4 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-none">
                        {wing.title}
                      </h4>
                      <p className="mt-2 text-sm text-[#425246] leading-relaxed max-w-3xl">
                        {wing.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <div className="px-3 py-1.5 bg-white border border-[#1B2B20] font-mono text-[11px] text-[#1B2B20] tabular-nums">
                        {wingDestinations.length} Routes · From{' '}
                        <strong className="text-[#164E36]">
                          {mexicoCurrency === 'USD'
                            ? `$${lowestWingPrice.toLocaleString('en-US')}`
                            : `MX$ ${lowestWingPrice.toLocaleString('en-US')}`}
                        </strong>
                      </div>
                      <button
                        type="button"
                        aria-expanded={isWingExpanded}
                        onClick={() => toggleWingExpanded(wing.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isWingExpanded
                            ? 'bg-[#1B2B20] text-[#F8F5EE] hover:bg-[#164E36]'
                            : 'bg-[#B84724] text-white hover:bg-[#99391B]'
                        }`}
                      >
                        <span>{isWingExpanded ? 'Collapse Wing' : 'Expand Wing'}</span>
                        {isWingExpanded ? (
                          <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isWingExpanded && (
                    <>
                      <div className="mt-6 bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-5">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724] mb-2.5">
                          Wing Highlights &amp; Stay Standard
                        </p>
                        <ul className="grid md:grid-cols-3 gap-3 text-xs text-[#1B2B20]">
                          {wing.signatureActivities.map((act) => (
                            <li key={act} className="flex items-start gap-2">
                              <span
                                className="font-mono font-bold shrink-0"
                                style={{ color: wing.accentHex }}
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 pt-3 border-t border-[#1B2B20]/15 text-xs text-[#1B2B20]">
                          <strong className="font-semibold">Lodging:</strong> {wing.lodgingNote}
                        </p>
                      </div>

                  {/* Wing Destination Routes Grid */}
                  <div className="mt-6 pt-4 border-b border-[#1B2B20]/20 pb-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#1B2B20]/85 min-w-0">
                      <Music className="w-4 h-4 text-[#B84724] shrink-0" aria-hidden="true" />
                      <span>
                        Hover any Mexican package card for floating musical notes
                        {mariachiSoundEnabled
                          ? ' & Alberto Vázquez’s "Maracas"'
                          : ' · turn on Maracas Sound to listen'}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-pressed={mariachiSoundEnabled}
                      onClick={handleToggleMariachiSound}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B84724] ${
                        mariachiSoundEnabled
                          ? 'bg-[#B84724] text-white hover:bg-[#99391B]'
                          : 'bg-[#FAF7F0] text-[#1B2B20] hover:bg-white'
                      }`}
                    >
                      {mariachiSoundEnabled ? (
                        <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {mariachiSoundEnabled ? 'Maracas Audio On' : 'Enable Maracas Audio'}
                      </span>
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                    {wingDestinations.map((dest) => {
                      const isSelected = selectedMexicoId === dest.id;
                      const isHovered = hoveredDestId === dest.id;
                      const pricing = computePackageTotal(dest.priceUsd, dest.priceMxn);

                      return (
                        <article
                          key={dest.id}
                          onMouseEnter={() => handleDestCardEnter(dest.id)}
                          onMouseLeave={() => handleDestCardLeave(dest.id)}
                          onFocus={() => handleDestCardEnter(dest.id)}
                          onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                              handleDestCardLeave(dest.id);
                            }
                          }}
                          className={`relative flex flex-col justify-between transition-[transform,border-color,background-color,box-shadow] duration-200 border-[1.5px] min-w-0 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#1B2B20] ${
                            isSelected
                              ? 'bg-[#FAF7F0] border-[#B84724] ring-1 ring-[#B84724]'
                              : isHovered
                                ? 'bg-[#FAF7F0] border-[#B84724]'
                                : 'bg-white border-[#1B2B20] hover:border-[#B84724]'
                          }`}
                        >
                          <FloatingSambaNotes active={isHovered} theme="mariachi" />

                          <div className="relative z-10">
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DB] border-b-[1.5px] border-[#1B2B20]">
                              <ResilientImage
                                src={dest.image}
                                fallbackSrc={dest.imageFallback}
                                alt={dest.imageAlt}
                                aspectClassName="aspect-[16/10]"
                                className="w-full h-full object-cover"
                                fallbackTitle={dest.title}
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2B20]/95 via-[#1B2B20]/55 to-transparent px-4 sm:px-5 py-3.5">
                                <p className="font-mono text-[11px] font-bold text-[#DDAA33] truncate">
                                  {dest.archiveCaption}
                                </p>
                                <p className="font-mono text-xs text-[#F8F5EE] truncate mt-0.5">
                                  {dest.transportMode}
                                </p>
                              </div>
                            </div>

                            <div className="p-4 sm:p-6 md:p-7">
                              <div className="flex items-center justify-between gap-3 text-xs text-[#425246] pb-3 border-b border-[#1B2B20]/15">
                                <span className="font-mono font-bold text-[#B84724] tabular-nums shrink-0">
                                  {dest.code} · {dest.durationDays} DAYS
                                </span>
                                <span className="font-mono text-[11px] uppercase tracking-[0.06em] truncate min-w-0 text-right">
                                  {isHovered
                                    ? mariachiSoundEnabled
                                      ? 'Playing "Maracas"'
                                      : '"Maracas" Track Ready'
                                    : dest.region}
                                </span>
                              </div>

                              <p
                                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium italic"
                                style={{ color: wing.accentHex }}
                              >
                                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                {dest.filmScene}
                              </p>

                              <h5 className="mt-2 font-display text-2xl font-bold text-[#1B2B20] leading-tight">
                                {dest.title}
                              </h5>
                              <p className="mt-2.5 text-sm text-[#425246] leading-relaxed">
                                {dest.summary}
                              </p>

                              <ul className="mt-5 space-y-2 text-xs text-[#1B2B20]">
                                {dest.highlights.map((item) => (
                                  <li key={item} className="flex items-start gap-2">
                                    <span
                                      className="font-mono font-bold shrink-0"
                                      style={{ color: wing.accentHex }}
                                      aria-hidden="true"
                                    >
                                      —
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>

                              {/* Wildlife, Food & Hotel Snapshot */}
                              <dl className="mt-5 pt-4 border-t border-[#1B2B20]/15 space-y-2 text-xs">
                                <div className="flex flex-col min-[420px]:flex-row items-start gap-1 min-[420px]:gap-2 text-[#1B2B20]">
                                  <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#164E36] shrink-0">
                                    <Binoculars className="w-3.5 h-3.5" aria-hidden="true" />
                                    Wildlife:
                                  </dt>
                                  <dd className="text-[#425246] min-w-0">{dest.wildlifeHighlight}</dd>
                                </div>
                                <div className="flex flex-col min-[420px]:flex-row items-start gap-1 min-[420px]:gap-2 text-[#1B2B20]">
                                  <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#B84724] shrink-0">
                                    <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                                    Food:
                                  </dt>
                                  <dd className="text-[#425246] min-w-0">{dest.foodHighlight}</dd>
                                </div>
                                <div className="flex flex-col min-[420px]:flex-row items-start gap-1 min-[420px]:gap-2 text-[#1B2B20]">
                                  <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#1B2B20] shrink-0">
                                    <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
                                    Stay:
                                  </dt>
                                  <dd className="text-[#425246] min-w-0">{dest.recommendedHotel}</dd>
                                </div>
                              </dl>
                            </div>
                          </div>

                          <div className="relative z-10 px-4 sm:px-6 md:px-7 py-4 sm:py-5 bg-[#FAF7F0] border-t-[1.5px] border-[#1B2B20] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                            <div className="min-w-0">
                              <span className="block font-mono text-[11px] text-[#425246] tabular-nums">
                                Base {formatMoney(dest.priceUsd, dest.priceMxn)}{' '}
                                {pricing.deltaUsd > 0 && (
                                  <span className="text-[#164E36] font-bold">
                                    + {formatMoney(pricing.deltaUsd, pricing.deltaMxn)} Ze ({activeGuestProfile.shortLabel})
                                  </span>
                                )}
                                {pricing.deltaUsd < 0 && (
                                  <span className="text-[#164E36] font-bold">
                                    &minus; {formatMoney(pricing.deltaUsd, pricing.deltaMxn)} ({activeGuestProfile.shortLabel})
                                  </span>
                                )}
                              </span>
                              <span className="font-mono text-2xl font-bold text-[#164E36] tabular-nums">
                                {formatMoney(pricing.totalUsd, pricing.totalMxn)}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onSelectMexicoDestination(dest.id)}
                              className={`w-full sm:w-auto text-center px-5 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.08em] border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B84724] ${
                                isSelected
                                  ? 'bg-[#B84724] text-white hover:bg-[#99391B]'
                                  : 'bg-[#1B2B20] text-[#F8F5EE] hover:bg-[#164E36]'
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
                    <div className="mt-10 pt-8 border-t-[1.5px] border-[#1B2B20] space-y-10">
                      {/* 3A: Yucatan Mayan Jungle Hotels & Eco-Lodges */}
                      <div>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#164E36] mb-1">
                              Wing 03 Lodging · Yucatan Rainforest Hotels &amp; Eco-Lodges
                            </p>
                            <h5 className="font-display text-2xl font-bold text-[#1B2B20]">
                              Choose Your Mayan Jungle Hotel or Canopy Rest House
                            </h5>
                          </div>

                          <div className="flex items-center gap-2 bg-white border-[1.5px] border-[#1B2B20] px-3 py-1.5 self-start md:self-auto">
                            <span className="font-mono text-[11px] font-bold uppercase text-[#425246]">
                              Jungle Nights:
                            </span>
                            <button
                              type="button"
                              aria-label="Decrease Yucatan nights"
                              onClick={() =>
                                onYucatanNightsChange(Math.max(2, yucatanNights - 1))
                              }
                              className="w-7 h-7 flex items-center justify-center border border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-sm font-bold text-[#1B2B20] cursor-pointer"
                            >
                              -
                            </button>
                            <span className="font-mono text-sm font-bold text-[#1B2B20] tabular-nums min-w-[4rem] text-center">
                              {yucatanNights} Nights
                            </span>
                            <button
                              type="button"
                              aria-label="Increase Yucatan nights"
                              onClick={() =>
                                onYucatanNightsChange(Math.min(10, yucatanNights + 1))
                              }
                              className="w-7 h-7 flex items-center justify-center border border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-sm font-bold text-[#1B2B20] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                          {YUCATAN_LODGES.map((lodge, lodgeIdx) => {
                            const isLodgeSelected = activeYucatanLodge.id === lodge.id;
                            return (
                              <article
                                key={lodge.id}
                                className={`bg-white flex flex-col justify-between border-[1.5px] transition-colors min-w-0 ${
                                  isLodgeSelected
                                    ? 'border-[#164E36] ring-1 ring-[#164E36]'
                                    : 'border-[#1B2B20] hover:border-[#164E36]'
                                } ${lodgeIdx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                              >
                                <div>
                                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DB] border-b-[1.5px] border-[#1B2B20]">
                                    <ResilientImage
                                      src={lodge.image}
                                      alt={lodge.imageAlt}
                                      aspectClassName="aspect-[4/3]"
                                      className="w-full h-full object-cover"
                                      fallbackTitle={lodge.name}
                                    />
                                  </div>

                                  <div className="p-5">
                                    <div className="flex items-center justify-between gap-2 text-xs text-[#425246] pb-2.5 border-b border-[#1B2B20]/15">
                                      <span className="font-mono text-[11px] font-bold uppercase text-[#164E36]">
                                        {lodge.tierLabel}
                                      </span>
                                      <span className="font-mono font-bold text-[#1B2B20] tabular-nums">
                                        {formatMoney(lodge.nightlyUsd, lodge.nightlyMxn)}/N
                                      </span>
                                    </div>
                                    <h6 className="mt-3 font-display text-xl font-bold text-[#1B2B20] leading-snug">
                                      {lodge.name}
                                    </h6>
                                    <p className="mt-1 font-mono text-[11px] text-[#425246]">
                                      {lodge.location}
                                    </p>
                                    <p className="mt-2.5 text-xs text-[#425246] leading-relaxed">
                                      {lodge.summary}
                                    </p>

                                    <ul className="mt-3.5 space-y-1.5 text-xs text-[#1B2B20]">
                                      {lodge.amenities.map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                          <span className="font-mono font-bold text-[#164E36] shrink-0" aria-hidden="true">
                                            —
                                          </span>
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>

                                    <p className="mt-3 pt-2.5 border-t border-[#1B2B20]/15 text-[11px] italic text-[#B84724]">
                                      {lodge.zeMarkupNote}
                                    </p>
                                  </div>
                                </div>

                                <div className="px-4 sm:px-5 py-4 bg-[#FAF7F0] border-t-[1.5px] border-[#1B2B20] flex flex-wrap items-center justify-between gap-3">
                                  <div>
                                    <span className="block font-mono text-[11px] text-[#425246] tabular-nums">
                                      {yucatanNights}-night stay
                                    </span>
                                    <span className="font-mono text-lg font-bold text-[#164E36] tabular-nums">
                                      {formatMoney(
                                        lodge.nightlyUsd * yucatanNights,
                                        lodge.nightlyMxn * yucatanNights
                                      )}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => onSelectYucatanLodge(lodge.id)}
                                    className={`px-3.5 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                      isLodgeSelected
                                        ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                                        : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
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
                      <div className="bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-[1.5px] border-[#1B2B20]">
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#164E36] mb-1">
                              Wing 03 Excursions · Select Your Mayan &amp; Cenote Activities
                            </p>
                            <h5 className="font-display text-2xl font-bold text-[#1B2B20]">
                              Jungle Activities &amp; Dawn Pyramid Walks (Per Traveler)
                            </h5>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="block font-mono text-[11px] uppercase text-[#425246]">
                              Selected Excursions ({activeYucatanActivities.length}/
                              {YUCATAN_ACTIVITIES.length})
                            </span>
                            <span className="font-mono text-xl font-bold text-[#164E36] tabular-nums">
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
                                className={`p-4 border-[1.5px] text-left transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                                  isChecked
                                    ? 'bg-[#EFE9DB] border-[#164E36]'
                                    : 'bg-[#FAF7F0] border-[#1B2B20]/40 hover:border-[#1B2B20]'
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#425246]">
                                      {activity.location} · {activity.duration}
                                    </span>
                                    <span
                                      className={`w-5 h-5 flex items-center justify-center border-[1.5px] shrink-0 ${
                                        isChecked
                                          ? 'bg-[#164E36] border-[#164E36] text-white'
                                          : 'border-[#1B2B20] text-transparent bg-white'
                                      }`}
                                    >
                                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    </span>
                                  </div>
                                  <p className="text-sm font-semibold text-[#1B2B20]">
                                    {activity.title}
                                  </p>
                                  <p className="mt-1 text-xs text-[#425246] leading-relaxed">
                                    {activity.description}
                                  </p>
                                </div>
                                <div className="mt-3 pt-2.5 border-t border-[#1B2B20]/15 flex items-baseline justify-between gap-2 text-xs">
                                  <span className="font-mono text-[11px] text-[#425246]">
                                    {isChecked ? 'Included in Yucatan quote' : 'Click to add'}
                                  </span>
                                  <span className="font-mono font-bold text-[#164E36] tabular-nums">
                                    +{formatMoney(activity.priceUsd, activity.priceMxn)}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Wing 03 Summary Action Bar */}
                        <div className="mt-6 pt-5 border-t-[1.5px] border-[#1B2B20] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="text-xs text-[#425246] space-y-0.5">
                            <p className="font-semibold text-[#1B2B20]">
                              Active Stay: {activeYucatanLodge.name} ({yucatanNights}N ={' '}
                              {formatMoney(yucatanStayUsd, yucatanStayMxn)}) ·{' '}
                              {activeYucatanActivities.length} Activities
                            </p>
                            <p>
                              Traveler Pricing Tier:{' '}
                              <strong className="text-[#164E36]">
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
                            className="w-full sm:w-auto text-center px-5 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-white bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
                          >
                            Book Yucatan Mayan Package
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Collapsible Jose's Duckburg Bird-Tourist & Surcharge Ledger */}
          <div className="mt-8 border-[1.5px] border-[#1B2B20] bg-[#FAF7F0]">
            <button
              type="button"
              aria-expanded={showSurchargeLedger}
              onClick={() => setShowSurchargeLedger((prev) => !prev)}
              className="w-full px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#EFE9DB] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20]">
                <Receipt className="w-4 h-4 text-[#B84724] shrink-0" aria-hidden="true" />
                Ze Carioca&rsquo;s Duckburg Guest Ledger, Women/Kids Discounts &amp; Bird Surcharges
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#164E36]">
                {showSurchargeLedger ? 'Collapse Ledger' : 'Open Pricing Ledger'}
                {showSurchargeLedger ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {showSurchargeLedger && (
              <div className="border-t-[1.5px] border-[#1B2B20] bg-white p-4 sm:p-6">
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
            )}
          </div>
        </div>

        {/* Collapsible 1942 El Grupo Archive, Wildlife, Cuisine & CDMX Tax/Customs Calculator */}
        <div className="mt-8 border-[1.5px] border-[#1B2B20] bg-[#EFE9DB]">
          <button
            type="button"
            aria-expanded={showExplorerArchive}
            onClick={() => setShowExplorerArchive((prev) => !prev)}
            className="w-full px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20]">
              <Landmark className="w-4 h-4 text-[#B84724] shrink-0" aria-hidden="true" />
              1942 El Grupo Archive, Mexican Wildlife &amp; Food + CDMX Hotel Tax Calculator
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#164E36]">
              {showExplorerArchive ? 'Collapse Archive & Taxes' : 'Expand Archive & Taxes'}
              {showExplorerArchive ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </span>
          </button>

          {showExplorerArchive && (
            <div className="border-t-[1.5px] border-[#1B2B20] bg-white px-4 sm:px-6 pb-8">
              <MexicoExplorerSubsections
                mexicoCurrency={mexicoCurrency}
                selectedMexicoHotelId={selectedMexicoHotelId}
                onSelectMexicoHotel={onSelectMexicoHotel}
                mexicoHotelNights={mexicoHotelNights}
                onMexicoHotelNightsChange={onMexicoHotelNightsChange}
                mexicoPaymentMethodId={mexicoPaymentMethodId}
                onSelectMexicoPaymentMethod={onSelectMexicoPaymentMethod}
                selectedDuckburgGuest={selectedDuckburgGuest}
                onSelectDuckburgGuest={onSelectDuckburgGuest}
                travelers={travelers}
                onApplyMexicoHotelToBooking={onApplyMexicoHotelToBooking}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
