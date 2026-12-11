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
  calculateMexicoHotelBill,
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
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
  selectedDuckburgGuest: DuckburgGuestId;
  onSelectDuckburgGuest: (id: DuckburgGuestId) => void;
  travelers: number;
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
  selectedDuckburgGuest,
  onSelectDuckburgGuest,
  travelers,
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
  const activeGuestProfile =
    DUCKBURG_GUEST_PROFILES.find((p) => p.id === selectedDuckburgGuest) ||
    DUCKBURG_GUEST_PROFILES[0];

  const nightlyRate =
    mexicoCurrency === 'USD' ? activeHotel.nightlyUsd : activeHotel.nightlyMxn;
  const customsFixedInCurrency =
    mexicoCurrency === 'USD'
      ? activePayment.customsFixedUsd
      : activePayment.customsFixedMxn;
  const characterCustomsPerGuest =
    mexicoCurrency === 'USD'
      ? activeGuestProfile.hotelCustomsFeeUsd
      : activeGuestProfile.hotelCustomsFeeMxn;
  const characterExclusivePerGuest = activeGuestProfile.exclusiveFees.reduce(
    (sum, fee) => sum + (mexicoCurrency === 'USD' ? fee.feeUsd : fee.feeMxn),
    0
  );

  const hotelBill = calculateMexicoHotelBill({
    nightlyRate,
    nights: mexicoHotelNights,
    paymentMethod: activePayment,
    guestProfile: activeGuestProfile,
    partySize: travelers,
    customsFixedInCurrency,
    characterCustomsPerGuestInCurrency: characterCustomsPerGuest,
  });

  const characterExclusiveTotal = characterExclusivePerGuest * travelers;
  const combinedGrandTotal = hotelBill.grandTotal + characterExclusiveTotal;
  const isDiscountTier = activeGuestProfile.zeMarkupRate < 0;

  const formatMoney = (amount: number) => {
    const abs = Math.abs(amount);
    const str =
      mexicoCurrency === 'USD'
        ? `$${abs.toLocaleString('en-US')}`
        : `MX$ ${abs.toLocaleString('en-US')}`;
    return amount < 0 ? `-${str}` : str;
  };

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
    <div className="space-y-16 mt-16 pt-16 border-t-[1.5px] border-[#1B2B20]">
      {/* 1. Walt Disney & El Grupo December 1942 Mexico Expedition Archive */}
      <div>
        <div className="max-w-2xl mb-8">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            1940s Field Photography · Walt Disney &amp; &ldquo;El Grupo&rdquo;
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
            Captured in 1942–1944 during Walt Disney&rsquo;s Mexico expedition
          </h3>
          <p className="mt-2.5 text-sm md:text-base text-[#425246] leading-relaxed">
            Real archival photographs documenting Walt Disney, Mary Blair, and the studio unit scouting Mexico City, Xochimilco, Patzcuaro, Veracruz, and Acapulco for <em>The Three Caballeros</em>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WALT_DISNEY_1942_MEXICO_ARCHIVE.map((item, idx) => (
            <figure
              key={item.id}
              className={`bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] flex flex-col min-w-0 ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DB] border-b-[1.5px] border-[#1B2B20]">
                <ResilientImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2B20]/90 via-[#1B2B20]/45 to-transparent px-4 py-3">
                  <p className="font-mono text-[11px] font-bold text-[#DDAA33]">
                    {item.year} · {item.location}
                  </p>
                </div>
              </div>

              <figcaption className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-xl font-bold text-[#1B2B20]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#425246] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* 2. Interactive Mexico Wildlife & Regional Gastronomy Explorer */}
      <div className="pt-16 border-t-[1.5px] border-[#1B2B20]">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            Mexico Field Guide · Wildlife &amp; Regional Cuisine
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
            Rare Mexican wildlife &amp; regional tables along the route
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Left Panel: Mexico Wildlife Switcher with Illustrated Thumbnail Buttons */}
          <div className="bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] p-4 sm:p-6 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#164E36]">
                  Endemic Wildlife &amp; Birdlife
                </p>
                <span className="font-mono text-xs font-bold text-[#425246] tabular-nums">
                  {activeWildlife.bestHours}
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden border-[1.5px] border-[#1B2B20] bg-white mb-5">
                <ResilientImage
                  src={activeWildlife.image}
                  alt={activeWildlife.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  fallbackTitle={activeWildlife.name}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2B20]/95 via-[#1B2B20]/50 to-transparent px-4 py-3">
                  <p className="font-display text-lg font-bold text-white">{activeWildlife.name}</p>
                  <p className="font-mono text-[11px] text-[#DDAA33]">{activeWildlife.habitat}</p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Mexico wildlife destinations"
                className="grid sm:grid-cols-2 gap-2.5 pb-5 border-b border-[#1B2B20]/20"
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
                      className={`p-2 border-[1.5px] text-left flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                        idx === MEXICO_WILDLIFE.length - 1 ? 'sm:col-span-2' : ''
                      } ${
                        isActive
                          ? 'bg-[#164E36] border-[#1B2B20] text-[#F8F5EE]'
                          : 'bg-white border-[#1B2B20] text-[#1B2B20] hover:bg-[#FAF7F0]'
                      }`}
                    >
                      <div className="w-14 h-10 sm:w-16 sm:h-12 overflow-hidden shrink-0 bg-[#EFE9DB] border border-[#1B2B20]">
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
                          className={`block font-mono text-[10px] truncate mt-0.5 ${
                            isActive ? 'text-[#9FE2B4]' : 'text-[#425246]'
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
                <p className="font-mono text-xs italic text-[#425246]">
                  {activeWildlife.scientificName}
                </p>
                <p className="mt-2 text-sm text-[#1B2B20] leading-relaxed">
                  {activeWildlife.description}
                </p>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#1B2B20]/20 text-xs text-[#425246]">
              <strong className="font-semibold text-[#1B2B20]">Spotting tip:</strong>{' '}
              {activeWildlife.spottingTip}
            </p>
          </div>

          {/* Right Panel: Mexico Regional Gastronomy Switcher with Illustrated Thumbnail Buttons */}
          <div className="bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] p-4 sm:p-6 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724]">
                  <Utensils className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Regional Mexican Cuisine
                </p>
                <span className="font-mono text-xs font-bold text-[#425246]">
                  {activeFood.region}
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden border-[1.5px] border-[#1B2B20] bg-white mb-5">
                <ResilientImage
                  src={activeFood.image}
                  alt={activeFood.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  fallbackTitle={activeFood.dishTitle}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2B20]/95 via-[#1B2B20]/50 to-transparent px-4 py-3">
                  <p className="font-display text-lg font-bold text-white">{activeFood.dishTitle}</p>
                  <p className="font-mono text-[11px] text-[#DDAA33]">{activeFood.classicPairing}</p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Mexico food regions"
                className="grid sm:grid-cols-2 gap-2.5 pb-5 border-b border-[#1B2B20]/20"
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
                      className={`p-2 border-[1.5px] text-left flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                        idx === MEXICO_FOOD.length - 1 ? 'sm:col-span-2' : ''
                      } ${
                        isActive
                          ? 'bg-[#B84724] border-[#1B2B20] text-[#F8F5EE]'
                          : 'bg-white border-[#1B2B20] text-[#1B2B20] hover:bg-[#FAF7F0]'
                      }`}
                    >
                      <div className="w-14 h-10 sm:w-16 sm:h-12 overflow-hidden shrink-0 bg-[#EFE9DB] border border-[#1B2B20]">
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
                          className={`block font-mono text-[10px] truncate mt-0.5 ${
                            isActive ? 'text-[#F8F5EE]' : 'text-[#425246]'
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
                <p className="font-mono text-xs font-bold text-[#B84724]">
                  Classic pairing: {activeFood.classicPairing}
                </p>
                <p className="mt-2 text-sm text-[#1B2B20] leading-relaxed">
                  {activeFood.description}
                </p>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#1B2B20]/20 text-xs italic text-[#425246]">
              <strong className="font-semibold not-italic text-[#1B2B20]">Panchito&rsquo;s table note:</strong>{' '}
              &ldquo;{activeFood.panchitoNote}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* 3. Famous 1940s CDMX Hotels & Tax/Customs Payment Desk */}
      <div className="pt-16 border-t-[1.5px] border-[#1B2B20]">
        <div className="max-w-3xl mb-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            1940s Famous CDMX Hotels · Mexican Lodging Taxes &amp; Customs Desk
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
            Where Walt Disney &amp; Caballeros stay in 1940s Mexico City
          </h3>
          <p className="mt-2.5 text-sm md:text-base text-[#425246] leading-relaxed">
            Stay at iconic 1940s CDMX landmarks photographed during Mexico&rsquo;s golden era—including Hotel Reforma, Walt Disney&rsquo;s 1942 base. Calculate{' '}
            <strong className="font-semibold text-[#1B2B20]">
              Mexico&rsquo;s 16% IVA, 3.5% ISH lodging tax, cross-border payment customs duties, and character pricing tiers
            </strong>{' '}
            side by side before locking your booking.
          </p>
        </div>

        {/* 3 Famous 1940s CDMX Hotels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {MEXICO_HOTELS_1940S.map((hotel, idx) => {
            const isSelected = hotel.id === activeHotel.id;
            const rate = mexicoCurrency === 'USD' ? hotel.nightlyUsd : hotel.nightlyMxn;

            return (
              <article
                key={hotel.id}
                className={`border-[1.5px] border-[#1B2B20] flex flex-col justify-between transition-colors min-w-0 ${
                  isSelected ? 'bg-[#FAF7F0] ring-1 ring-[#B84724]' : 'bg-white'
                } ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DB] border-b-[1.5px] border-[#1B2B20]">
                    <ResilientImage
                      src={hotel.image}
                      fallbackSrc={hotel.imageFallback}
                      alt={`${hotel.name} 1940s archival photograph in Mexico City`}
                      aspectClassName="aspect-[4/3]"
                      className="w-full h-full object-cover"
                      fallbackTitle={`${hotel.name} · ${hotel.eraNote}`}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2B20]/90 via-[#1B2B20]/45 to-transparent px-4 py-3">
                      <p className="font-mono text-[11px] font-bold text-[#DDAA33] truncate">
                        {hotel.archiveCaption}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#425246]">
                      <span className="truncate uppercase">{hotel.cityArea}</span>
                      <span className="font-bold text-[#B84724] whitespace-nowrap">
                        {hotel.eraNote}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-2xl font-bold text-[#1B2B20] leading-tight">
                      {hotel.name}
                    </h4>

                    <p className="mt-2.5 text-sm text-[#425246] leading-relaxed">
                      {hotel.historySummary}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs text-[#1B2B20]">
                      {hotel.services.map((service) => (
                        <li key={service} className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#B84724] shrink-0" aria-hidden="true">
                            —
                          </span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 pt-4 border-t border-[#1B2B20]/15 text-xs italic text-[#425246]">
                      Panchito&rsquo;s note: &ldquo;{hotel.panchitoTip}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-6 py-4 sm:py-5 bg-[#EFE9DB] border-t-[1.5px] border-[#1B2B20] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-[#425246]">
                      Standard 1940s Rate
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#164E36] tabular-nums">
                      {formatMoney(rate)}
                      <span className="text-xs font-normal text-[#425246]"> / night</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMexicoHotel(hotel.id)}
                    className={`px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B84724] ${
                      isSelected
                        ? 'bg-[#B84724] text-white hover:bg-[#99391B]'
                        : 'bg-white text-[#1B2B20] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    {isSelected ? 'Selected Hotel' : 'Select Hotel'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mexico Hotel Taxes, Payment Customs & Character Pricing Calculator */}
        <div className="bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-4 sm:p-6 md:p-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] bg-white min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b-[1.5px] border-[#1B2B20]">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#164E36] mb-1">
                  Mexican IVA · ISH Hospitality Tax · Border Customs &amp; Character Rates
                </p>
                <h4 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
                  Mexico Hotel Payment Calculator
                </h4>
              </div>
              <span className="font-mono text-xs font-bold text-[#B84724] tabular-nums">
                {activeHotel.name}
              </span>
            </div>

            {/* Stay Duration */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1B2B20]/20">
              <div>
                <label
                  htmlFor="mexico-hotel-nights-input"
                  className="block text-sm font-semibold text-[#1B2B20]"
                >
                  Length of Stay in CDMX / Mexico
                </label>
                <p className="text-xs text-[#425246] mt-0.5">
                  Taxes (16% IVA + 3.5% ISH) and payment customs adjust with nights &amp; character rate
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease Mexico hotel nights"
                  onClick={() => onMexicoHotelNightsChange(Math.max(1, mexicoHotelNights - 1))}
                  className="w-11 h-11 flex items-center justify-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-base font-bold text-[#1B2B20] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724]"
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
                  className="w-20 min-h-[44px] text-center font-mono text-sm font-bold text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] tabular-nums focus:outline-none focus:border-[#B84724]"
                />
                <button
                  type="button"
                  aria-label="Increase Mexico hotel nights"
                  onClick={() => onMexicoHotelNightsChange(Math.min(14, mexicoHotelNights + 1))}
                  className="w-11 h-11 flex items-center justify-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-base font-bold text-[#1B2B20] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Character & Family Tier Selector inside Hotel Calculator */}
            <div className="mt-6 pb-6 border-b border-[#1B2B20]/20">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                <label
                  htmlFor="hotel-calc-character-select"
                  className="text-sm font-semibold text-[#1B2B20]"
                >
                  Character / Family Billing Tier ({travelers}{' '}
                  {travelers === 1 ? 'Guest' : 'Guests'})
                </label>
                <span className="font-mono text-xs font-bold text-[#164E36] tabular-nums">
                  {activeGuestProfile.zeMarkupRate > 0 ? '+' : ''}
                  {Math.round(activeGuestProfile.zeMarkupRate * 100)}% Room Rate
                </span>
              </div>
              <select
                id="hotel-calc-character-select"
                value={activeGuestProfile.id}
                onChange={(e) =>
                  onSelectDuckburgGuest(e.target.value as DuckburgGuestId)
                }
                className="w-full min-h-[44px] px-3.5 py-2 text-sm font-medium text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
              >
                <optgroup label="Women &amp; Children Courtesy Rates (Customs Stamp Waived)">
                  {DUCKBURG_GUEST_PROFILES.filter(
                    (p) => p.rateCategory === 'women-children'
                  ).map((profile) => (
                    <option key={profile.id} value={profile.id}>
                      {profile.name} ({Math.round(profile.zeMarkupRate * 100)}% · {profile.hotelCustomsLabel})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Disney Family Bundles (Customs Stamp Waived)">
                  {DUCKBURG_GUEST_PROFILES.filter(
                    (p) => p.rateCategory === 'family'
                  ).map((profile) => (
                    <option key={profile.id} value={profile.id}>
                      {profile.name} ({Math.round(profile.zeMarkupRate * 100)}% · {profile.hotelCustomsLabel})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Duckburg Adult &amp; VIP Tiers">
                  {DUCKBURG_GUEST_PROFILES.filter(
                    (p) => p.rateCategory === 'gouge'
                  ).map((profile) => (
                    <option key={profile.id} value={profile.id}>
                      {profile.name} (
                      {profile.zeMarkupRate > 0
                        ? `+${Math.round(profile.zeMarkupRate * 100)}%`
                        : '0%'} · {profile.hotelCustomsLabel})
                    </option>
                  ))}
                </optgroup>
              </select>
              <p className="mt-1.5 font-mono text-[11px] text-[#425246]">
                {activeGuestProfile.hotelCustomsLabel}
              </p>
            </div>

            {/* Payment Method Selector with Taxes, Customs & FX Fees */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-[#1B2B20] mb-3">
                Payment Method (Hotel Taxes, Customs &amp; Clearing Fees)
              </p>

              <div
                className="grid sm:grid-cols-2 gap-3"
                role="radiogroup"
                aria-label="Mexico hotel payment method"
              >
                {MEXICO_PAYMENT_METHODS.map((method) => {
                  const active = method.id === activePayment.id;
                  const methodCustomsPct = Math.round(
                    (method.customsClearanceRate + method.feeRate) * 1000
                  ) / 10;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectMexicoPaymentMethod(method.id)}
                      className={`p-4 border-[1.5px] text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84724] ${
                        active
                          ? 'bg-[#B84724] text-white border-[#1B2B20]'
                          : 'bg-[#FAF7F0] text-[#1B2B20] border-[#1B2B20] hover:bg-[#EFE9DB]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold">
                          {renderPaymentIcon(method.id)}
                          {method.shortLabel}
                        </span>
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            active ? 'text-[#DDAA33]' : 'text-[#B84724]'
                          }`}
                        >
                          +{methodCustomsPct}% customs/FX
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-snug ${
                          active ? 'text-[#F8F5EE]' : 'text-[#425246]'
                        }`}
                      >
                        {method.panchitoRuleTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-4 bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] text-xs text-[#1B2B20] leading-relaxed">
                <strong className="font-semibold text-[#B84724]">
                  {activePayment.label}:
                </strong>{' '}
                {activePayment.explanation}
              </div>
            </div>
          </div>

          {/* Right Side: Itemized Hotel Taxes, Customs & Character Invoice */}
          <div className="lg:col-span-5 bg-[#1B2B20] text-[#F8F5EE] p-4 sm:p-6 md:p-8 flex flex-col justify-between min-w-0">
            <div>
              <p className="font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-[0.14em]">
                CDMX Customs &amp; Front Desk
              </p>
              <h4 className="font-display text-2xl font-bold text-[#F8F5EE] mt-1">
                Itemized Hotel, Tax &amp; Customs Bill
              </h4>
              <p className="mt-1 font-mono text-xs text-[#D7E6DB]">
                {activeHotel.name} · {mexicoHotelNights}{' '}
                {mexicoHotelNights === 1 ? 'Night' : 'Nights'} ·{' '}
                {activeGuestProfile.shortLabel} ({travelers}x)
              </p>

              <dl className="mt-6 pt-5 border-t border-white/20 space-y-3 text-xs sm:text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#D7E6DB] min-w-0">
                    Room rate ({formatMoney(nightlyRate)} &times; {mexicoHotelNights})
                  </dt>
                  <dd className="font-mono font-semibold tabular-nums shrink-0">
                    {formatMoney(hotelBill.roomBase)}
                  </dd>
                </div>

                {hotelBill.characterRoomAdjustment !== 0 && (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt
                      className={`min-w-0 ${
                        isDiscountTier ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
                      }`}
                    >
                      {activeGuestProfile.shortLabel} rate (
                      {activeGuestProfile.zeMarkupRate > 0 ? '+' : ''}
                      {Math.round(activeGuestProfile.zeMarkupRate * 100)}%)
                    </dt>
                    <dd
                      className={`font-mono font-semibold tabular-nums shrink-0 ${
                        isDiscountTier ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
                      }`}
                    >
                      {hotelBill.characterRoomAdjustment > 0 ? '+' : ''}
                      {formatMoney(hotelBill.characterRoomAdjustment)}
                    </dd>
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-4 pt-2 border-t border-white/15">
                  <dt className="text-[#D7E6DB] min-w-0">
                    Mexico IVA Lodging Tax (16%)
                  </dt>
                  <dd className="font-mono text-[#F8F5EE] tabular-nums shrink-0">
                    +{formatMoney(hotelBill.ivaTax)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#D7E6DB] min-w-0">
                    CDMX ISH Hospitality Tax (3.5%)
                  </dt>
                  <dd className="font-mono text-[#F8F5EE] tabular-nums shrink-0">
                    +{formatMoney(hotelBill.ishLodgingTax)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#D7E6DB] min-w-0">
                    {activePayment.shortLabel} FX / Clearing (
                    {Math.round(activePayment.feeRate * 1000) / 10}%)
                  </dt>
                  <dd
                    className={`font-mono tabular-nums shrink-0 ${
                      hotelBill.paymentProcessingFee === 0
                        ? 'text-[#9FE2B4]'
                        : 'text-[#DDAA33]'
                    }`}
                  >
                    {hotelBill.paymentProcessingFee === 0
                      ? `${formatMoney(0)} (0%)`
                      : `+${formatMoney(hotelBill.paymentProcessingFee)}`}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#D7E6DB] min-w-0">
                    {activePayment.shortLabel} Customs (
                    {Math.round(activePayment.customsClearanceRate * 1000) / 10}%
                    {activeGuestProfile.birdTariffsWaived
                      ? ', stamp waived'
                      : ` + ${formatMoney(customsFixedInCurrency)} stamp`}
                    )
                  </dt>
                  <dd className="font-mono text-[#DDAA33] tabular-nums shrink-0">
                    +
                    {formatMoney(
                      hotelBill.paymentCustomsDuty + hotelBill.paymentCustomsFixed
                    )}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 pt-2 border-t border-white/15">
                  <dt className="text-[#D7E6DB] min-w-0">
                    Character border customs ({activeGuestProfile.shortLabel} ·{' '}
                    {travelers}x)
                  </dt>
                  <dd
                    className={`font-mono tabular-nums shrink-0 ${
                      hotelBill.characterCustomsFee === 0
                        ? 'text-[#9FE2B4]'
                        : 'text-[#DDAA33]'
                    }`}
                  >
                    {hotelBill.characterCustomsFee === 0
                      ? `${formatMoney(0)} (Waived)`
                      : `+${formatMoney(hotelBill.characterCustomsFee)}`}
                  </dd>
                </div>

                {characterExclusiveTotal > 0 && (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#DDAA33] min-w-0">
                      Character special fees ({activeGuestProfile.exclusiveFees.length} items &times;{' '}
                      {travelers}x)
                    </dt>
                    <dd className="font-mono text-[#DDAA33] tabular-nums shrink-0">
                      +{formatMoney(characterExclusiveTotal)}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="flex flex-wrap items-baseline justify-between gap-3 font-mono text-xs text-[#D7E6DB] mb-2">
                <span>Total Taxes &amp; Customs Subtotal</span>
                <span className="tabular-nums text-[#DDAA33]">
                  +{formatMoney(hotelBill.totalTaxesAndCustoms)}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#F8F5EE]">
                  Total Hotel, Customs &amp; Character Bill
                </span>
                <span className="font-mono text-3xl font-bold text-[#DDAA33] tabular-nums">
                  {formatMoney(combinedGrandTotal)}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#D7E6DB]">
                Includes 16% IVA, 3.5% ISH, {activePayment.shortLabel} customs clearance, and {activeGuestProfile.name}&rsquo;s rate &amp; border fees.
              </p>

              <button
                type="button"
                onClick={onApplyMexicoHotelToBooking}
                className="mt-6 w-full min-h-[44px] px-4 sm:px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap text-center leading-snug cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B2B20] focus-visible:ring-[#DDAA33]"
              >
                Use This CDMX Hotel &amp; Payment in Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
