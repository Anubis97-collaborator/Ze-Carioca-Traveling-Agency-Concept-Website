import { Check, Luggage, Plane, PlaneLanding, Ticket } from 'lucide-react';
import {
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_AIRLINE_IMAGES,
  MEXICO_AIRLINE_ROUTES,
  MEXICO_CABIN_CLASSES,
  MEXICO_CHECKED_BAG_FEE,
  MexicoCabinId,
  MexicoFlightId,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface MexicoAirlinesSectionProps {
  mexicoCurrency: 'USD' | 'BRL' | 'MXN';
  selectedFlightId: MexicoFlightId | '';
  onSelectFlightId: (id: MexicoFlightId) => void;
  selectedCabinId: MexicoCabinId;
  onSelectCabinId: (id: MexicoCabinId) => void;
  includeCheckedBag: boolean;
  onToggleCheckedBag: () => void;
  selectedDuckburgGuest: DuckburgGuestId;
  onApplyFlightToBooking: (flightId: MexicoFlightId, linkedDestId: string) => void;
}

export function MexicoAirlinesSection({
  mexicoCurrency,
  selectedFlightId,
  onSelectFlightId,
  selectedCabinId,
  onSelectCabinId,
  includeCheckedBag,
  onToggleCheckedBag,
  selectedDuckburgGuest,
  onApplyFlightToBooking,
}: MexicoAirlinesSectionProps) {
  const activeRoute =
    MEXICO_AIRLINE_ROUTES.find((r) => r.id === selectedFlightId) ||
    MEXICO_AIRLINE_ROUTES[0];
  const activeCabin =
    MEXICO_CABIN_CLASSES.find((c) => c.id === selectedCabinId) ||
    MEXICO_CABIN_CLASSES[0];
  const activeGuestProfile =
    DUCKBURG_GUEST_PROFILES.find((p) => p.id === selectedDuckburgGuest) ||
    DUCKBURG_GUEST_PROFILES[0];

  const isDiscountTier = activeGuestProfile.zeMarkupRate < 0;

  const formatMoney = (usd: number, mxn: number) => {
    const absUsd = Math.abs(usd);
    const absMxn = Math.abs(mxn);
    if (mexicoCurrency === 'MXN') {
      return `MX$ ${absMxn.toLocaleString('en-US')}`;
    }
    if (mexicoCurrency === 'BRL') {
      return `R$ ${Math.round(absUsd * 5.62).toLocaleString('en-US')}`;
    }
    return `$${absUsd.toLocaleString('en-US')}`;
  };

  const computeRouteFare = (route: (typeof MEXICO_AIRLINE_ROUTES)[number]) => {
    const baseUsd = route.baseFareUsd;
    const baseMxn = route.baseFareMxn;
    const cabinUsd = activeCabin.addonUsd;
    const cabinMxn = activeCabin.addonMxn;
    const bagUsd =
      !activeCabin.includesCheckedBag && includeCheckedBag
        ? MEXICO_CHECKED_BAG_FEE.usd
        : 0;
    const bagMxn =
      !activeCabin.includesCheckedBag && includeCheckedBag
        ? MEXICO_CHECKED_BAG_FEE.mxn
        : 0;

    const taxesTotalUsd =
      route.duckburgTaxUsd + route.tuaAirportFeeUsd + route.fuelNavigationUsd;
    const taxesTotalMxn =
      route.duckburgTaxMxn + route.tuaAirportFeeMxn + route.fuelNavigationMxn;

    const fareAdjustmentUsd = Math.round(
      (baseUsd + cabinUsd) * activeGuestProfile.zeMarkupRate
    );
    const fareAdjustmentMxn = Math.round(
      (baseMxn + cabinMxn) * activeGuestProfile.zeMarkupRate
    );

    const totalUsd =
      baseUsd + cabinUsd + bagUsd + taxesTotalUsd + fareAdjustmentUsd;
    const totalMxn =
      baseMxn + cabinMxn + bagMxn + taxesTotalMxn + fareAdjustmentMxn;

    return {
      baseUsd,
      baseMxn,
      cabinUsd,
      cabinMxn,
      bagUsd,
      bagMxn,
      taxesTotalUsd,
      taxesTotalMxn,
      fareAdjustmentUsd,
      fareAdjustmentMxn,
      totalUsd,
      totalMxn,
    };
  };

  const activeFare = computeRouteFare(activeRoute);

  return (
    <div className="mb-14 pb-14 border-b-[1.5px] border-[#1B2B20]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            <Plane className="w-3.5 h-3.5 text-[#164E36]" aria-hidden="true" />
            Duckburg Airport (DBK) to Mexico Hubs · Fares &amp; On Approach
          </p>
          <h4 className="font-display text-2xl md:text-4xl font-bold text-[#1B2B20] leading-[0.98] tracking-tight [text-wrap:balance]">
            Fly from Duckburg to Mexico&rsquo;s major cities
          </h4>
          <p className="mt-3 text-sm md:text-base text-[#1B2B20]/85 leading-relaxed">
            Board direct Aeromexico, Volaris, and Mexicana-heritage flights from Duckburg (DBK) into Mexico City (MEX), Cancun &amp; Yucatan (CUN), Guadalajara (GDL), and Veracruz (VER)—with full airfare, TUA airport fees, and aerial{' '}
            <em className="italic font-semibold text-[#1B2B20]">On Approach</em> window views.
          </p>
        </div>

        <div className="text-left lg:text-right shrink-0">
          <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B2B20]/70">
            Active Flight Tier
          </span>
          <span className="font-mono text-sm font-bold text-[#164E36] tabular-nums">
            {activeRoute.airlineName} · {activeRoute.flightCode} ({activeRoute.airportCode})
          </span>
        </div>
      </div>

      {/* Primary Split: On Approach Aerial Showcase (7 cols) + Airline Carrier & Fare Ledger (5 cols) */}
      <div className="grid lg:grid-cols-12 border-[1.5px] border-[#1B2B20] bg-white items-stretch">
        {/* Left: Featured On Approach Window View + City Approach Switcher Strip */}
        <div className="lg:col-span-7 flex flex-col justify-between p-4 sm:p-5 md:p-6 bg-[#EFE9DB] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] gap-4 min-w-0">
          <div className="bg-white border-[1.5px] border-[#1B2B20] overflow-hidden flex-1 flex flex-col">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFE9DB]">
              <ResilientImage
                src={activeRoute.approachImage}
                alt={activeRoute.approachImageAlt}
                aspectClassName="aspect-[16/9]"
                className="w-full h-full object-cover"
                fallbackTitle={activeRoute.approachHeadline}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 sm:p-5 md:p-6">
                <p className="font-mono text-xs font-bold text-[#DDAA33] mb-1">
                  {activeRoute.airlineName} {activeRoute.flightCode} · DBK &rarr;{' '}
                  {activeRoute.airportCode} · {activeRoute.duration}
                </p>
                <h5 className="font-display text-xl md:text-2xl font-bold text-white">
                  {activeRoute.approachHeadline}
                </h5>
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t-[1.5px] border-[#1B2B20] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-[#FAF7F0]">
              <p className="text-xs md:text-sm text-[#1B2B20]/85 leading-relaxed min-w-0">
                {activeRoute.approachViewNote}
              </p>
              <span className="font-mono text-xs font-bold text-[#B84724] sm:whitespace-nowrap shrink-0 tabular-nums">
                {activeRoute.aircraft}
              </span>
            </div>
          </div>

          {/* 4 Major Mexican Cities Selector Strip with Aerial Thumbnails */}
          <div
            role="tablist"
            aria-label="Select Mexican city On Approach flight"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {MEXICO_AIRLINE_ROUTES.map((route) => {
              const isSelected = route.id === activeRoute.id;
              const fare = computeRouteFare(route);
              return (
                <button
                  key={route.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectFlightId(route.id)}
                  className={`overflow-hidden border-[1.5px] text-left transition-colors flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                    isSelected
                      ? 'bg-[#1B2B20] text-white border-[#1B2B20]'
                      : 'bg-white text-[#1B2B20] border-[#1B2B20] hover:bg-[#FAF7F0]'
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFE9DB] border-b border-[#1B2B20]">
                    <ResilientImage
                      src={route.approachImage}
                      alt={route.approachImageAlt}
                      aspectClassName="aspect-[16/9]"
                      className="w-full h-full object-cover"
                      fallbackTitle={route.cityName}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-2 py-1 flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] font-bold text-[#DDAA33] tabular-nums">
                        DBK&rarr;{route.airportCode}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-white tabular-nums">
                        {formatMoney(fare.totalUsd, fare.totalMxn)}
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5">
                    <span className="block text-xs font-semibold truncate">
                      {route.cityName}
                    </span>
                    <span
                      className={`block font-mono text-[10px] truncate mt-0.5 ${
                        isSelected ? 'text-[#EFE9DB]/80' : 'text-[#1B2B20]/70'
                      }`}
                    >
                      {route.airlineName} · {route.flightCode}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Airline Fleet Visuals + Ticket Price, Taxes & Fees Calculator */}
        <div className="lg:col-span-5 bg-[#FAF7F0] flex flex-col justify-between min-w-0">
          <div>
            {/* Dual Airline Fleet Showcase Strip */}
            <div className="grid grid-cols-1 min-[440px]:grid-cols-2 border-b-[1.5px] border-[#1B2B20] bg-[#EFE9DB]">
              <div className="relative aspect-[16/9] overflow-hidden border-b-[1.5px] min-[440px]:border-b-0 min-[440px]:border-r-[1.5px] border-[#1B2B20]">
                <ResilientImage
                  src={MEXICO_AIRLINE_IMAGES.inFlightCarrier}
                  alt="Aeromexico commercial aircraft banking over Mexican volcanic mountain peaks en route from Duckburg"
                  aspectClassName="aspect-[16/9]"
                  className="w-full h-full object-cover"
                  fallbackTitle="Aeromexico · Duckburg to Mexico"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 py-1.5">
                  <p className="font-mono text-[10px] font-bold text-white truncate">
                    In Flight · DBK &rarr; Mexico
                  </p>
                </div>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden">
                <ResilientImage
                  src={MEXICO_AIRLINE_IMAGES.terminalFleet}
                  alt="Aeromexico and Volaris jetliners parked at sunlit Mexican airport terminal gates"
                  aspectClassName="aspect-[16/9]"
                  className="w-full h-full object-cover"
                  fallbackTitle="Mexico Hub Terminals"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 py-1.5">
                  <p className="font-mono text-[10px] font-bold text-white truncate">
                    Arrival Gates · MEX / CUN / GDL
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b border-[#1B2B20]/20">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84724]">
                    <PlaneLanding className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="break-words">{activeRoute.airportName}</span>
                  </p>
                  <h5 className="mt-1 font-display text-2xl font-bold text-[#1B2B20]">
                    Airfare &amp; Airport Fee Breakdown
                  </h5>
                </div>
                <span className="font-mono text-[11px] text-[#1B2B20]/75 sm:whitespace-nowrap">
                  {activeRoute.frequency}
                </span>
              </div>

              {/* Cabin Class Switcher */}
              <div className="mt-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B2B20] mb-2">
                  Cabin &amp; Window Seating Tier
                </p>
                <div
                  role="radiogroup"
                  aria-label="Mexico flight cabin class"
                  className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2"
                >
                  {MEXICO_CABIN_CLASSES.map((cabin) => {
                    const active = cabin.id === activeCabin.id;
                    return (
                      <button
                        key={cabin.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onSelectCabinId(cabin.id)}
                        className={`px-2.5 py-2 border-[1.5px] text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                          active
                            ? 'bg-[#B84724] text-white border-[#1B2B20]'
                            : 'bg-white text-[#1B2B20] border-[#1B2B20] hover:bg-[#EFE9DB]'
                        }`}
                      >
                        <span className="block font-mono text-[10px] font-bold truncate">
                          {cabin.shortLabel}
                        </span>
                        <span
                          className={`block font-mono text-[11px] tabular-nums mt-0.5 ${
                            active ? 'text-[#DDAA33]' : 'text-[#164E36]'
                          }`}
                        >
                          {cabin.addonUsd === 0
                            ? 'Base fare'
                            : `+${formatMoney(cabin.addonUsd, cabin.addonMxn)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#1B2B20]/80">{activeCabin.perks}</p>
              </div>

              {/* Optional Checked Sombrero / Luggage Toggle */}
              {!activeCabin.includesCheckedBag && (
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={includeCheckedBag}
                  onClick={onToggleCheckedBag}
                  className={`mt-3 w-full p-2.5 border-[1.5px] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                    includeCheckedBag
                      ? 'bg-[#EFE9DB] border-[#164E36]'
                      : 'bg-white border-[#1B2B20] hover:bg-[#FAF7F0]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B2B20]">
                    <Luggage className="w-4 h-4 text-[#164E36] shrink-0" aria-hidden="true" />
                    {MEXICO_CHECKED_BAG_FEE.label}
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs font-bold text-[#164E36] tabular-nums">
                      +{formatMoney(MEXICO_CHECKED_BAG_FEE.usd, MEXICO_CHECKED_BAG_FEE.mxn)}
                    </span>
                    <span
                      className={`w-4 h-4 flex items-center justify-center border border-[#1B2B20] ${
                        includeCheckedBag
                          ? 'bg-[#164E36] text-white'
                          : 'text-transparent bg-white'
                      }`}
                    >
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              )}

              {/* Itemized Airfare + Taxes & Fees */}
              <dl className="mt-4 pt-4 border-t border-[#1B2B20]/20 space-y-2 text-xs">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[#1B2B20]/80 min-w-0">
                    One-way Ticket ({activeRoute.flightCode} · DBK &rarr; {activeRoute.airportCode})
                  </dt>
                  <dd className="font-mono font-bold text-[#1B2B20] tabular-nums shrink-0">
                    {formatMoney(activeFare.baseUsd, activeFare.baseMxn)}
                  </dd>
                </div>

                {activeFare.cabinUsd > 0 && (
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#1B2B20]/80 min-w-0">Cabin Upgrade ({activeCabin.shortLabel})</dt>
                    <dd className="font-mono font-bold text-[#1B2B20] tabular-nums shrink-0">
                      +{formatMoney(activeFare.cabinUsd, activeFare.cabinMxn)}
                    </dd>
                  </div>
                )}

                {activeFare.bagUsd > 0 && (
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#1B2B20]/80 min-w-0">Checked Luggage / Sombrero Case</dt>
                    <dd className="font-mono font-bold text-[#1B2B20] tabular-nums shrink-0">
                      +{formatMoney(activeFare.bagUsd, activeFare.bagMxn)}
                    </dd>
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[#1B2B20]/80 min-w-0">Duckburg Airport Departure Fee (DBK)</dt>
                  <dd className="font-mono text-[#1B2B20] tabular-nums shrink-0">
                    +{formatMoney(activeRoute.duckburgTaxUsd, activeRoute.duckburgTaxMxn)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[#1B2B20]/80 min-w-0">
                    Mexico Airport Usage Tax (TUA · {activeRoute.airportCode})
                  </dt>
                  <dd className="font-mono text-[#1B2B20] tabular-nums shrink-0">
                    +{formatMoney(activeRoute.tuaAirportFeeUsd, activeRoute.tuaAirportFeeMxn)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[#1B2B20]/80 min-w-0">Fuel &amp; Airspace Navigation Surcharge</dt>
                  <dd className="font-mono text-[#1B2B20] tabular-nums shrink-0">
                    +{formatMoney(activeRoute.fuelNavigationUsd, activeRoute.fuelNavigationMxn)}
                  </dd>
                </div>

                {activeFare.fareAdjustmentUsd !== 0 && (
                  <div className="flex items-baseline justify-between gap-3 pt-1 border-t border-dashed border-[#1B2B20]/20">
                    <dt
                      className={`min-w-0 ${
                        isDiscountTier
                          ? 'font-semibold text-[#164E36]'
                          : 'font-semibold text-[#B84724]'
                      }`}
                    >
                      {activeGuestProfile.shortLabel} Airfare{' '}
                      {isDiscountTier ? 'Courtesy Discount' : 'Surcharge'} (
                      {activeGuestProfile.zeMarkupRate > 0 ? '+' : ''}
                      {Math.round(activeGuestProfile.zeMarkupRate * 100)}%)
                    </dt>
                    <dd
                      className={`font-mono font-bold tabular-nums shrink-0 ${
                        isDiscountTier ? 'text-[#164E36]' : 'text-[#B84724]'
                      }`}
                    >
                      {isDiscountTier ? '-' : '+'}
                      {formatMoney(
                        activeFare.fareAdjustmentUsd,
                        activeFare.fareAdjustmentMxn
                      )}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-4 bg-[#EFE9DB] border-t-[1.5px] border-[#1B2B20] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#1B2B20]/70">
                Per-Traveler Flight Total (Taxes &amp; TUA)
              </span>
              <span className="font-mono text-2xl font-bold text-[#164E36] tabular-nums">
                {formatMoney(activeFare.totalUsd, activeFare.totalMxn)}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onApplyFlightToBooking(activeRoute.id, activeRoute.linkedMexicoDestinationId)
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#1B2B20] hover:bg-[#164E36] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B2B20]"
            >
              <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
              Add Flight
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
