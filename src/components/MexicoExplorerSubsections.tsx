import { useState } from 'react';
import {
  Banknote,
  Camera,
  Check,
  CreditCard,
  ReceiptText,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import {
  MEXICO_FOOD,
  MEXICO_HOTELS_1940S,
  MEXICO_PAYMENT_METHODS,
  MEXICO_WILDLIFE,
  MexicoHistoricHotel,
  MexicoPaymentMethodId,
  WALT_DISNEY_1942_MEXICO_ARCHIVE,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface MexicoExplorerSubsectionsProps {
  mexicoCurrency: 'USD' | 'MXN';
  selectedMexicoHotelId: string;
  onSelectMexicoHotel: (hotelId: string) => void;
  mexicoHotelNights: number;
  onMexicoHotelNightsChange: (nights: number) => void;
  mexicoPaymentMethodId: MexicoPaymentMethodId;
  onSelectMexicoPaymentMethod: (methodId: MexicoPaymentMethodId) => void;
  onApplyMexicoHotelToBooking: () => void;
}

export function MexicoExplorerSubsections({
  mexicoCurrency,
  selectedMexicoHotelId,
  onSelectMexicoHotel,
  mexicoHotelNights,
  onMexicoHotelNightsChange,
  mexicoPaymentMethodId,
  onSelectMexicoPaymentMethod,
  onApplyMexicoHotelToBooking,
}: MexicoExplorerSubsectionsProps) {
  const [activeWildlifeId, setActiveWildlifeId] = useState<string>(MEXICO_WILDLIFE[0].id);
  const [activeFoodId, setActiveFoodId] = useState<string>(MEXICO_FOOD[0].id);

  const activeWildlife =
    MEXICO_WILDLIFE.find((w) => w.id === activeWildlifeId) || MEXICO_WILDLIFE[0];
  const activeFood = MEXICO_FOOD.find((f) => f.id === activeFoodId) || MEXICO_FOOD[0];

  const activeHotel: MexicoHistoricHotel =
    MEXICO_HOTELS_1940S.find((h) => h.id === selectedMexicoHotelId) || MEXICO_HOTELS_1940S[0];
  const activePayment =
    MEXICO_PAYMENT_METHODS.find((m) => m.id === mexicoPaymentMethodId) ||
    MEXICO_PAYMENT_METHODS[0];

  const nightlyRate =
    mexicoCurrency === 'USD' ? activeHotel.nightlyUsd : activeHotel.nightlyMxn;
  const roomTotal = nightlyRate * mexicoHotelNights;

  const formatMoney = (amount: number) =>
    mexicoCurrency === 'USD'
      ? `$${amount.toLocaleString('en-US')}`
      : `MX$ ${amount.toLocaleString('en-US')}`;

  const renderPaymentIcon = (id: MexicoPaymentMethodId) => {
    switch (id) {
      case 'cash':
        return <Banknote className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'travelers-check':
        return <ReceiptText className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'credit-card':
        return <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'agency-draft':
        return <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-16 mt-16 pt-16 border-t border-[#E2E7E1]">
      {/* 1. Walt Disney & El Grupo December 1942 Mexico Expedition Archive */}
      <div>
        <div className="max-w-2xl mb-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A63A24] mb-2">
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            1940s Field Photography · Walt Disney &amp; &ldquo;El Grupo&rdquo;
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
            Captured in 1942–1944 during Walt Disney&rsquo;s Mexico expedition
          </h3>
          <p className="mt-2.5 text-sm md:text-base text-[#4B5B53] leading-relaxed">
            Real archival photographs documenting Walt Disney, Mary Blair, and the studio unit scouting Mexico City, Xochimilco, Patzcuaro, Veracruz, and Acapulco for <em>The Three Caballeros</em>.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {WALT_DISNEY_1942_MEXICO_ARCHIVE.map((item) => (
            <figure
              key={item.id}
              className="bg-[#FAF9F6] border border-[#E2E7E1] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9EEEA] border-b border-[#E2E7E1]">
                <ResilientImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3">
                  <p className="font-mono text-[11px] text-[#FFE066]">
                    {item.year} · {item.location}
                  </p>
                </div>
              </div>

              <figcaption className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-lg font-semibold text-[#13221C]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#4B5B53] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* 2. Interactive Mexico Wildlife & Regional Gastronomy Explorer */}
      <div className="pt-16 border-t border-[#E2E7E1]">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#A63A24] mb-2">
            Mexico Field Guide · Wildlife &amp; Regional Cuisine
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
            Rare Mexican wildlife &amp; regional tables along the route
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Panel: Mexico Wildlife Switcher with Illustrated Thumbnail Buttons */}
          <div className="bg-[#FAF9F6] border border-[#E2E7E1] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="text-xs font-medium text-[#0E6F4E]">
                  Endemic Wildlife &amp; Birdlife
                </p>
                <span className="font-mono text-xs text-[#4B5B53] tabular-nums">
                  {activeWildlife.bestHours}
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E2E7E1] bg-white mb-5">
                <ResilientImage
                  src={activeWildlife.image}
                  alt={activeWildlife.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  fallbackTitle={activeWildlife.name}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3">
                  <p className="text-sm font-semibold text-white">{activeWildlife.name}</p>
                  <p className="text-xs text-white/85">{activeWildlife.habitat}</p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Mexico wildlife destinations"
                className="grid sm:grid-cols-2 gap-2.5 pb-5 border-b border-[#E2E7E1]"
              >
                {MEXICO_WILDLIFE.map((item, idx) => {
                  const isActive = activeWildlife.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveWildlifeId(item.id)}
                      className={`p-2 rounded-lg border text-left flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] ${
                        idx === MEXICO_WILDLIFE.length - 1 ? 'sm:col-span-2' : ''
                      } ${
                        isActive
                          ? 'bg-[#0E6F4E] border-[#0E6F4E] text-white'
                          : 'bg-white border-[#E2E7E1] text-[#13221C] hover:border-[#0E6F4E]/50'
                      }`}
                    >
                      <div className="w-16 h-12 rounded overflow-hidden shrink-0 bg-[#E9EEEA] border border-black/10">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          aspectClassName="aspect-[4/3]"
                          className="w-full h-full object-cover"
                          fallbackTitle={item.shortLabel}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold leading-snug">
                          {item.shortLabel}
                        </span>
                        <span
                          className={`block text-[11px] truncate mt-0.5 ${
                            isActive ? 'text-[#DDF2E3]' : 'text-[#4B5B53]'
                          }`}
                        >
                          {item.habitat.split('·')[0].trim()}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4">
                <p className="text-xs italic text-[#4B5B53]">{activeWildlife.scientificName}</p>
                <p className="mt-2 text-sm text-[#354A40] leading-relaxed">
                  {activeWildlife.description}
                </p>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#E2E7E1] text-xs text-[#4B5B53]">
              <strong className="font-semibold text-[#13221C]">Spotting tip:</strong>{' '}
              {activeWildlife.spottingTip}
            </p>
          </div>

          {/* Right Panel: Mexico Regional Gastronomy Switcher with Illustrated Thumbnail Buttons */}
          <div className="bg-[#FAF9F6] border border-[#E2E7E1] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A63A24]">
                  <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                  Regional Mexican Cuisine
                </p>
                <span className="font-mono text-xs text-[#4B5B53]">
                  {activeFood.region}
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E2E7E1] bg-white mb-5">
                <ResilientImage
                  src={activeFood.image}
                  alt={activeFood.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  fallbackTitle={activeFood.dishTitle}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3">
                  <p className="text-sm font-semibold text-white">{activeFood.dishTitle}</p>
                  <p className="text-xs text-white/85">{activeFood.classicPairing}</p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Mexico food regions"
                className="grid sm:grid-cols-2 gap-2.5 pb-5 border-b border-[#E2E7E1]"
              >
                {MEXICO_FOOD.map((item, idx) => {
                  const isActive = activeFood.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFoodId(item.id)}
                      className={`p-2 rounded-lg border text-left flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63A24] ${
                        idx === MEXICO_FOOD.length - 1 ? 'sm:col-span-2' : ''
                      } ${
                        isActive
                          ? 'bg-[#A63A24] border-[#A63A24] text-white'
                          : 'bg-white border-[#E2E7E1] text-[#13221C] hover:border-[#A63A24]/50'
                      }`}
                    >
                      <div className="w-16 h-12 rounded overflow-hidden shrink-0 bg-[#E9EEEA] border border-black/10">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          aspectClassName="aspect-[4/3]"
                          className="w-full h-full object-cover"
                          fallbackTitle={item.shortLabel}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold leading-snug">
                          {item.shortLabel}
                        </span>
                        <span
                          className={`block text-[11px] truncate mt-0.5 ${
                            isActive ? 'text-[#FFE8E2]' : 'text-[#4B5B53]'
                          }`}
                        >
                          {item.region}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4">
                <p className="text-xs font-medium text-[#A63A24]">
                  Classic pairing: {activeFood.classicPairing}
                </p>
                <p className="mt-2 text-sm text-[#354A40] leading-relaxed">
                  {activeFood.description}
                </p>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#E2E7E1] text-xs italic text-[#4B5B53]">
              <strong className="font-semibold not-italic text-[#13221C]">Panchito&rsquo;s table note:</strong>{' '}
              &ldquo;{activeFood.panchitoNote}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* 3. Famous 1940s CDMX Hotels & Honest Zero-Surcharge Payment Desk */}
      <div className="pt-16 border-t border-[#E2E7E1]">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium text-[#A63A24] mb-2">
            1940s Famous CDMX Hotels &amp; Transparent Billing
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
            Where Walt Disney &amp; Caballeros stay in 1940s Mexico City
          </h3>
          <p className="mt-2.5 text-sm md:text-base text-[#4B5B53] leading-relaxed">
            Stay at iconic 1940s CDMX landmarks photographed during Mexico&rsquo;s golden era—including Hotel Reforma, Walt Disney&rsquo;s 1942 base. Because Jose Carioca only runs his cheeky fee tricks back in Brazil,{' '}
            <strong className="font-semibold text-[#13221C]">
              Mexico hotels charge strictly normal official rates with 0% Jose surcharges across every payment method.
            </strong>
          </p>
        </div>

        {/* 3 Famous 1940s CDMX Hotels */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {MEXICO_HOTELS_1940S.map((hotel) => {
            const isSelected = hotel.id === activeHotel.id;
            const rate = mexicoCurrency === 'USD' ? hotel.nightlyUsd : hotel.nightlyMxn;

            return (
              <article
                key={hotel.id}
                className={`bg-[#FAF9F6] rounded-xl overflow-hidden flex flex-col justify-between transition-colors border ${
                  isSelected
                    ? 'border-[#A63A24] ring-1 ring-[#A63A24]/25'
                    : 'border-[#E2E7E1] hover:border-[#A63A24]/50'
                }`}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9EEEA] border-b border-[#E2E7E1]">
                    <ResilientImage
                      src={hotel.image}
                      fallbackSrc={hotel.imageFallback}
                      alt={`${hotel.name} 1940s archival photograph in Mexico City`}
                      aspectClassName="aspect-[4/3]"
                      className="w-full h-full object-cover"
                      fallbackTitle={`${hotel.name} · ${hotel.eraNote}`}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3">
                      <p className="font-mono text-[11px] text-white/90 truncate">
                        {hotel.archiveCaption}
                      </p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4B5B53]">
                      <span className="truncate">{hotel.cityArea}</span>
                      <span className="font-mono text-[#13221C] whitespace-nowrap">
                        {hotel.eraNote}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-2xl font-semibold text-[#13221C] leading-snug">
                      {hotel.name}
                    </h4>

                    <p className="mt-2.5 text-sm text-[#4B5B53] leading-relaxed">
                      {hotel.historySummary}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-[#354A40]">
                      {hotel.services.map((service) => (
                        <li key={service} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#A63A24] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 pt-4 border-t border-[#E2E7E1] text-xs italic text-[#4B5B53]">
                      Panchito&rsquo;s note: &ldquo;{hotel.panchitoTip}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="px-6 py-5 bg-white border-t border-[#E2E7E1] flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-[#4B5B53]">Standard 1940s Rate</span>
                    <span className="font-mono text-2xl font-semibold text-[#13221C] tabular-nums">
                      {formatMoney(rate)}
                      <span className="text-xs font-normal text-[#4B5B53]"> / night</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMexicoHotel(hotel.id)}
                    className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A63A24] ${
                      isSelected
                        ? 'bg-[#A63A24] text-white hover:bg-[#8A2F1C]'
                        : 'bg-[#FAF9F6] border border-[#D4DCD5] text-[#13221C] hover:bg-[#E9EEEA]'
                    }`}
                  >
                    {isSelected ? 'Selected Hotel' : 'Select Hotel'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Standard Zero-Markup Mexico Payment Desk */}
        <div className="bg-[#FAF9F6] border border-[#E2E7E1] rounded-xl overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#E2E7E1] bg-white">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#E2E7E1]">
              <div>
                <p className="text-xs font-medium text-[#0E6F4E] mb-1">
                  Standard Front-Desk Billing · Zero Jose Tricks Allowed
                </p>
                <h4 className="font-display text-2xl font-semibold text-[#13221C]">
                  Normal Mexico Hotel Payment Calculator
                </h4>
              </div>
              <span className="font-mono text-xs text-[#4B5B53] tabular-nums">
                {activeHotel.name}
              </span>
            </div>

            {/* Stay Duration */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E7E1]">
              <div>
                <label
                  htmlFor="mexico-hotel-nights-input"
                  className="block text-sm font-semibold text-[#13221C]"
                >
                  Length of Stay in CDMX / Mexico
                </label>
                <p className="text-xs text-[#4B5B53] mt-0.5">
                  Standard nightly rack rate with 0% agency fee across all payment types
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease Mexico hotel nights"
                  onClick={() => onMexicoHotelNightsChange(Math.max(1, mexicoHotelNights - 1))}
                  className="w-11 h-11 flex items-center justify-center border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] rounded-lg text-base font-semibold text-[#13221C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63A24]"
                >
                  -
                </button>
                <input
                  id="mexico-hotel-nights-input"
                  type="number"
                  min={1}
                  max={14}
                  value={mexicoHotelNights}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!Number.isNaN(val)) {
                      onMexicoHotelNightsChange(Math.min(14, Math.max(1, val)));
                    }
                  }}
                  className="w-20 min-h-[44px] text-center font-mono text-sm font-semibold text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg tabular-nums focus:outline-none focus:border-[#A63A24]"
                />
                <button
                  type="button"
                  aria-label="Increase Mexico hotel nights"
                  onClick={() => onMexicoHotelNightsChange(Math.min(14, mexicoHotelNights + 1))}
                  className="w-11 h-11 flex items-center justify-center border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] rounded-lg text-base font-semibold text-[#13221C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63A24]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Payment Method Selector (All 0%) */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-[#13221C] mb-3">
                Payment Method (All Standard Options Honored at 0% Fee)
              </p>

              <div
                className="grid sm:grid-cols-2 gap-3"
                role="radiogroup"
                aria-label="Mexico hotel payment method"
              >
                {MEXICO_PAYMENT_METHODS.map((method) => {
                  const active = method.id === activePayment.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectMexicoPaymentMethod(method.id)}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63A24] ${
                        active
                          ? 'bg-[#A63A24] text-white border-[#A63A24]'
                          : 'bg-[#FAF9F6] text-[#13221C] border-[#E2E7E1] hover:border-[#A63A24]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold">
                          {renderPaymentIcon(method.id)}
                          {method.shortLabel}
                        </span>
                        <span
                          className={`font-mono text-xs font-medium tabular-nums ${
                            active ? 'text-[#FFE066]' : 'text-[#0E6F4E]'
                          }`}
                        >
                          0% fee
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-snug ${
                          active ? 'text-[#FFF5F2]' : 'text-[#4B5B53]'
                        }`}
                      >
                        {method.panchitoRuleTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-4 rounded-lg bg-[#FDF4E3]/80 border border-[#EFE0C2] text-xs text-[#354A40] leading-relaxed">
                <strong className="font-semibold text-[#13221C]">
                  {activePayment.label}:
                </strong>{' '}
                {activePayment.explanation}
              </div>
            </div>
          </div>

          {/* Right Side: Transparent Mexico Reception Receipt */}
          <div className="lg:col-span-5 bg-[#13221C] text-white p-6 md:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#FFE066] uppercase tracking-wider">
                CDMX Official Front Desk
              </p>
              <h4 className="font-display text-2xl font-semibold mt-1">
                Standard Hotel Invoice
              </h4>
              <p className="mt-1 text-xs text-white/70">
                {activeHotel.name} · {mexicoHotelNights}{' '}
                {mexicoHotelNights === 1 ? 'Night' : 'Nights'}
              </p>

              <dl className="mt-6 pt-5 border-t border-white/15 space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/75">
                    Room rate ({formatMoney(nightlyRate)} &times; {mexicoHotelNights})
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {formatMoney(roomTotal)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/75">
                    Jose Carioca &ldquo;No-Stress&rdquo; Fee
                  </dt>
                  <dd className="font-mono font-medium text-[#6CE095] tabular-nums">
                    {formatMoney(0)} (Not valid in Mexico)
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/75">
                    {activePayment.shortLabel} surcharge
                  </dt>
                  <dd className="font-mono font-medium text-[#6CE095] tabular-nums">
                    {formatMoney(0)} (0%)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-white/80">Total Normal Mexico Bill</span>
                <span className="font-mono text-3xl font-semibold text-[#FFE066] tabular-nums">
                  {formatMoney(roomTotal)}
                </span>
              </div>
              <p className="mt-2 text-xs text-white/65">
                Standard Mexican hospitality: exact published suite price, whether paying by Peso cash, credit card, or traveler&rsquo;s checks.
              </p>

              <button
                type="button"
                onClick={onApplyMexicoHotelToBooking}
                className="mt-6 w-full px-5 py-3 text-sm font-semibold text-[#13221C] bg-[#FFD43B] hover:bg-[#FFE066] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13221C] focus-visible:ring-[#FFD43B]"
              >
                Use This CDMX Hotel in Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
