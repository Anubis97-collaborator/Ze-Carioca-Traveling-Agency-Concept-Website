import { Check, CreditCard, Banknote, ReceiptText, Stamp } from 'lucide-react';
import {
  ARCHIVE_HOTEL_FALLBACKS,
  HistoricHotel,
  PAYMENT_METHODS,
  PaymentMethodId,
  RIO_HOTELS_1940S,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface HotelsSectionProps {
  currency: 'USD' | 'BRL';
  onCurrencyChange: (currency: 'USD' | 'BRL') => void;
  selectedHotelId: string;
  onSelectHotel: (hotelId: string) => void;
  nights: number;
  onNightsChange: (nights: number) => void;
  paymentMethodId: PaymentMethodId;
  onSelectPaymentMethod: (methodId: PaymentMethodId) => void;
  onApplyToBooking: () => void;
}

export function HotelsSection({
  currency,
  onCurrencyChange,
  selectedHotelId,
  onSelectHotel,
  nights,
  onNightsChange,
  paymentMethodId,
  onSelectPaymentMethod,
  onApplyToBooking,
}: HotelsSectionProps) {
  const activeHotel: HistoricHotel =
    RIO_HOTELS_1940S.find((h) => h.id === selectedHotelId) || RIO_HOTELS_1940S[0];
  const activePayment =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) || PAYMENT_METHODS[0];

  const nightlyRate =
    currency === 'USD' ? activeHotel.nightlyUsd : activeHotel.nightlyBrl;
  const roomSubtotal = nightlyRate * nights;
  const zeLazinessFee = currency === 'USD' ? 15 : 85;
  const paymentAdjustment = Math.round(roomSubtotal * activePayment.feeRate);
  const grandTotal = roomSubtotal + zeLazinessFee + paymentAdjustment;

  const formatMoney = (amount: number) =>
    currency === 'USD'
      ? `$${amount.toLocaleString('en-US')}`
      : `R$ ${amount.toLocaleString('en-US')}`;

  const renderPaymentIcon = (id: PaymentMethodId) => {
    switch (id) {
      case 'cash':
        return <Banknote className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'travelers-check':
        return <ReceiptText className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'credit-card':
        return <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'donald-iou':
        return <Stamp className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section id="hotels" className="py-16 md:py-20 bg-[#F8F5EE] border-t-[1.5px] border-[#1B2B20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header & Currency Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
              03 · 1940s Landmark Hotels &amp; Ledger
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance]">
              Where Duckburg guests stay in 1940s Rio de Janeiro
            </h2>
            <p className="mt-4 text-base text-[#1B2B20]/85 leading-relaxed">
              Hand-picked landmark hotels from Rio&rsquo;s golden 1940s era—documented with archival photography, room rates, vintage services, and Ze&rsquo;s famously relaxed billing rules.
            </p>
          </div>

          <div
            role="group"
            aria-label="Hotel rate currency"
            className="inline-flex items-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] self-start lg:self-auto"
          >
            {(['USD', 'BRL'] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => onCurrencyChange(unit)}
                className={`px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                  currency === unit
                    ? 'bg-[#1B2B20] text-white'
                    : 'text-[#1B2B20] hover:bg-[#EFE9DB]'
                }`}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Historic 1940s Hotels with Archival Photography in Broadsheet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {RIO_HOTELS_1940S.map((hotel, idx) => {
            const isSelected = hotel.id === activeHotel.id;
            const rate = currency === 'USD' ? hotel.nightlyUsd : hotel.nightlyBrl;

            return (
              <article
                key={hotel.id}
                className={`border-[1.5px] border-[#1B2B20] flex flex-col justify-between transition-colors ${
                  isSelected ? 'bg-[#FAF7F0] ring-1 ring-[#164E36]' : 'bg-white'
                } ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div>
                  <div className="p-4 pb-0">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DB] border border-[#1B2B20]">
                      <ResilientImage
                        src={hotel.image}
                        fallbackSrc={
                          hotel.id === 'copacabana-palace'
                            ? ARCHIVE_HOTEL_FALLBACKS.copacabanaPalace
                            : hotel.id === 'hotel-gloria'
                              ? ARCHIVE_HOTEL_FALLBACKS.hotelGloria
                              : ARCHIVE_HOTEL_FALLBACKS.hotelSerrador
                        }
                        alt={`${hotel.name} 1940s archival photograph in Rio de Janeiro`}
                        aspectClassName="aspect-[4/3]"
                        className="w-full h-full object-cover"
                        fallbackTitle={`${hotel.name} · ${hotel.eraNote}`}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3.5 py-2.5">
                        <p className="font-mono text-[10px] text-white/95 truncate">
                          {hotel.archiveCaption}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84724]">
                      <span className="truncate">{hotel.neighborhood}</span>
                      <span className="text-[#1B2B20] whitespace-nowrap">
                        {hotel.eraNote}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold text-[#1B2B20] leading-tight">
                      {hotel.name}
                    </h3>

                    <p className="mt-2 text-sm text-[#1B2B20]/85 leading-relaxed">
                      {hotel.historySummary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[#1B2B20]/85">
                      {hotel.services.map((service) => (
                        <li key={service} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#164E36] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 pt-3 border-t border-dashed border-[#1B2B20]/20 text-xs italic text-[#1B2B20]/80">
                      Ze&rsquo;s note: &ldquo;{hotel.zeTip}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-4 bg-[#EFE9DB] border-t border-[#1B2B20]/20 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#1B2B20]/70">
                      1940s Suite Rate
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#164E36] tabular-nums">
                      {formatMoney(rate)}
                      <span className="text-xs font-normal text-[#1B2B20]/75"> / night</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectHotel(hotel.id)}
                    className={`px-4 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36] ${
                      isSelected
                        ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                        : 'bg-white text-[#1B2B20] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'Select Hotel'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Ze Carioca's Laid-Back Billing & Payment Calculator */}
        <div className="bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-4 sm:p-6 md:p-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] bg-white min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#1B2B20]/20">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724] mb-1">
                  Zero-Paperwork Billing Policy
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
                  Calculate your stay &amp; choose how to pay Ze
                </h3>
              </div>
              <span className="font-mono text-xs font-bold text-[#164E36] tabular-nums">
                {activeHotel.name}
              </span>
            </div>

            {/* Stay Duration Control */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1B2B20]/20">
              <div>
                <label
                  htmlFor="hotel-nights-input"
                  className="block text-sm font-semibold text-[#1B2B20]"
                >
                  Length of Stay in Rio
                </label>
                <p className="text-xs text-[#1B2B20]/75 mt-0.5">
                  Adjust nights to preview room subtotal and payment fees
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease nights"
                  onClick={() => onNightsChange(Math.max(1, nights - 1))}
                  className="w-11 h-11 flex items-center justify-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-base font-bold text-[#1B2B20] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
                >
                  -
                </button>
                <input
                  id="hotel-nights-input"
                  type="number"
                  min={1}
                  max={14}
                  value={nights}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!Number.isNaN(val)) {
                      onNightsChange(Math.min(14, Math.max(1, val)));
                    }
                  }}
                  className="w-20 min-h-[44px] text-center font-mono text-sm font-bold text-[#1B2B20] bg-white border-[1.5px] border-[#1B2B20] tabular-nums focus:outline-none focus:border-[#164E36]"
                />
                <button
                  type="button"
                  aria-label="Increase nights"
                  onClick={() => onNightsChange(Math.min(14, nights + 1))}
                  className="w-11 h-11 flex items-center justify-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-base font-bold text-[#1B2B20] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mt-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B2B20] mb-3">
                Payment Method (Cash preferred — less walking for Ze)
              </p>

              <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Payment method">
                {PAYMENT_METHODS.map((method) => {
                  const active = method.id === activePayment.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectPaymentMethod(method.id)}
                      className={`p-4 border-[1.5px] text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                        active
                          ? 'bg-[#164E36] text-white border-[#1B2B20]'
                          : 'bg-[#FAF7F0] text-[#1B2B20] border-[#1B2B20] hover:bg-[#EFE9DB]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold">
                          {renderPaymentIcon(method.id)}
                          {method.shortLabel}
                        </span>
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            active ? 'text-[#DDAA33]' : 'text-[#164E36]'
                          }`}
                        >
                          {method.feeRate === 0
                            ? '0% fee'
                            : `+${Math.round(method.feeRate * 100)}%`}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-snug ${
                          active ? 'text-[#F8F5EE]/90' : 'text-[#1B2B20]/75'
                        }`}
                      >
                        {method.zeRuleTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-4 bg-[#EFE9DB] border border-[#1B2B20] text-xs text-[#1B2B20]/90 leading-relaxed">
                <strong className="font-semibold text-[#1B2B20]">
                  {activePayment.label}:
                </strong>{' '}
                {activePayment.zeExplanation}
              </div>
            </div>
          </div>

          {/* Right Side: Live Itemized Bill in #1B2B20 Broadsheet Audit Desk Style */}
          <div className="lg:col-span-5 bg-[#1B2B20] text-[#F8F5EE] p-4 sm:p-6 md:p-8 flex flex-col justify-between min-w-0">
            <div>
              <p className="font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-[0.14em]">
                Ze Carioca Audit Desk
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold mt-1 text-white">
                Estimated Hotel Tab
              </h3>
              <p className="mt-1 font-mono text-xs text-[#EFE9DB]/75">
                {activeHotel.name} · {nights} {nights === 1 ? 'Night' : 'Nights'}
              </p>

              <dl className="mt-6 pt-5 border-t border-white/20 space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#EFE9DB]/85 min-w-0">
                    Room rate ({formatMoney(nightlyRate)} &times; {nights})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-white shrink-0">
                    {formatMoney(roomSubtotal)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#EFE9DB]/85 min-w-0">
                    Ze&rsquo;s &ldquo;No-Stress&rdquo; Booking Fee
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-white shrink-0">
                    {formatMoney(zeLazinessFee)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#EFE9DB]/85 min-w-0">
                    {activePayment.shortLabel} adjustment (
                    {activePayment.feeRate === 0
                      ? '0%'
                      : `+${Math.round(activePayment.feeRate * 100)}%`}
                    )
                  </dt>
                  <dd
                    className={`font-mono font-bold tabular-nums shrink-0 ${
                      paymentAdjustment === 0 ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
                    }`}
                  >
                    {paymentAdjustment === 0
                      ? formatMoney(0)
                      : `+${formatMoney(paymentAdjustment)}`}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#EFE9DB]/85">
                  Total Hotel Estimate
                </span>
                <span className="font-mono text-3xl font-bold text-[#DDAA33] tabular-nums">
                  {formatMoney(grandTotal)}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#EFE9DB]/70">
                Scrooge McDuck&rsquo;s #1 dime is never valid tender for room or Samba tabs.
              </p>

              <button
                type="button"
                onClick={onApplyToBooking}
                className="mt-6 w-full min-h-[44px] px-4 sm:px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border-2 border-white/20 transition-colors whitespace-normal sm:whitespace-nowrap text-center leading-snug cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B2B20] focus-visible:ring-[#DDAA33]"
              >
                Use This Hotel &amp; Payment in Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
