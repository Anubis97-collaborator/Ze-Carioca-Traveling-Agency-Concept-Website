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
    <section id="hotels" className="py-20 bg-[#FAF9F6] border-t border-[#E2E7E1]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header & Currency Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#136930] mb-2">
              03. 1940s Historic Hotels &amp; Payment Desk
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
              Where Duckburg guests stay in 1940s Rio de Janeiro
            </h2>
            <p className="mt-3 text-base text-[#4B5B53] leading-relaxed">
              Hand-picked landmark hotels from Rio&rsquo;s golden 1940s era—documented with archival photography, room rates, vintage services, and Ze&rsquo;s famously relaxed billing rules.
            </p>
          </div>

          <div
            role="group"
            aria-label="Hotel rate currency"
            className="flex items-center gap-1 p-1 bg-[#F2F4F1] border border-[#E2E7E1] rounded-lg self-start lg:self-auto"
          >
            {(['USD', 'BRL'] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => onCurrencyChange(unit)}
                className={`px-3 py-1.5 font-mono text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#136930] ${
                  currency === unit
                    ? 'bg-[#13221C] text-white'
                    : 'text-[#4B5B53] hover:text-[#13221C]'
                }`}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Historic 1940s Hotels with Archival Photography */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {RIO_HOTELS_1940S.map((hotel) => {
            const isSelected = hotel.id === activeHotel.id;
            const rate = currency === 'USD' ? hotel.nightlyUsd : hotel.nightlyBrl;

            return (
              <article
                key={hotel.id}
                className={`bg-white rounded-xl overflow-hidden flex flex-col justify-between transition-colors border ${
                  isSelected
                    ? 'border-[#136930] ring-1 ring-[#136930]/20'
                    : 'border-[#E2E7E1] hover:border-[#136930]/50'
                }`}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9EEEA] border-b border-[#E2E7E1]">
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
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3">
                      <p className="font-mono text-[11px] text-white/90 truncate">
                        {hotel.archiveCaption}
                      </p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4B5B53]">
                      <span>{hotel.neighborhood}</span>
                      <span className="font-mono text-[#13221C] whitespace-nowrap">
                        {hotel.eraNote}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#13221C] leading-snug">
                      {hotel.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#4B5B53] leading-relaxed">
                      {hotel.historySummary}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-[#354A40]">
                      {hotel.services.map((service) => (
                        <li key={service} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#136930] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 pt-4 border-t border-[#E2E7E1] text-xs italic text-[#4B5B53]">
                      Ze&rsquo;s note: &ldquo;{hotel.zeTip}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="px-6 py-5 bg-[#F2F4F1]/60 border-t border-[#E2E7E1] flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-[#4B5B53]">1940s Suite Rate</span>
                    <span className="font-mono text-2xl font-semibold text-[#13221C] tabular-nums">
                      {formatMoney(rate)}
                      <span className="text-xs font-normal text-[#4B5B53]"> / night</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectHotel(hotel.id)}
                    className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#136930] ${
                      isSelected
                        ? 'bg-[#136930] text-white hover:bg-[#0E5225]'
                        : 'bg-white border border-[#D4DCD5] text-[#13221C] hover:bg-[#E9EEEA]'
                    }`}
                  >
                    {isSelected ? 'Selected Hotel' : 'Select Hotel'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Ze Carioca's Laid-Back Billing & Payment Calculator */}
        <div className="bg-white border border-[#E2E7E1] rounded-xl overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#E2E7E1]">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#E2E7E1]">
              <div>
                <p className="text-xs font-medium text-[#136930] mb-1">
                  Zero-Paperwork Billing Policy
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#13221C]">
                  Calculate your stay &amp; choose how to pay Ze
                </h3>
              </div>
              <span className="font-mono text-xs text-[#4B5B53] tabular-nums">
                {activeHotel.name}
              </span>
            </div>

            {/* Stay Duration Control */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E7E1]">
              <div>
                <label
                  htmlFor="hotel-nights-input"
                  className="block text-sm font-semibold text-[#13221C]"
                >
                  Length of Stay in Rio
                </label>
                <p className="text-xs text-[#4B5B53] mt-0.5">
                  Adjust nights to preview room subtotal and payment fees
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease nights"
                  onClick={() => onNightsChange(Math.max(1, nights - 1))}
                  className="w-11 h-11 flex items-center justify-center border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] rounded-lg text-base font-semibold text-[#13221C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#136930]"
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
                  className="w-20 min-h-[44px] text-center font-mono text-sm font-semibold text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg tabular-nums focus:outline-none focus:border-[#136930]"
                />
                <button
                  type="button"
                  aria-label="Increase nights"
                  onClick={() => onNightsChange(Math.min(14, nights + 1))}
                  className="w-11 h-11 flex items-center justify-center border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] rounded-lg text-base font-semibold text-[#13221C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#136930]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-[#13221C] mb-3">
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
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#136930] ${
                        active
                          ? 'bg-[#136930] text-white border-[#136930]'
                          : 'bg-[#FAF9F6] text-[#13221C] border-[#E2E7E1] hover:border-[#136930]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold">
                          {renderPaymentIcon(method.id)}
                          {method.shortLabel}
                        </span>
                        <span
                          className={`font-mono text-xs font-medium tabular-nums ${
                            active ? 'text-[#FFE066]' : 'text-[#136930]'
                          }`}
                        >
                          {method.feeRate === 0
                            ? '0% fee'
                            : `+${Math.round(method.feeRate * 100)}%`}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-snug ${
                          active ? 'text-[#E6F4EA]' : 'text-[#4B5B53]'
                        }`}
                      >
                        {method.zeRuleTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-4 rounded-lg bg-[#F7F1D5]/65 border border-[#E5DBB3] text-xs text-[#354A40] leading-relaxed">
                <strong className="font-semibold text-[#13221C]">
                  {activePayment.label}:
                </strong>{' '}
                {activePayment.zeExplanation}
              </div>
            </div>
          </div>

          {/* Right Side: Live Itemized Bill */}
          <div className="lg:col-span-5 bg-[#13221C] text-white p-6 md:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#FFE066] uppercase tracking-wider">
                Ze Carioca Ledger
              </p>
              <h3 className="font-display text-2xl font-semibold mt-1">
                Estimated Hotel Tab
              </h3>
              <p className="mt-1 text-xs text-white/70">
                {activeHotel.name} · {nights} {nights === 1 ? 'Night' : 'Nights'}
              </p>

              <dl className="mt-6 pt-5 border-t border-white/15 space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/75">
                    Room rate ({formatMoney(nightlyRate)} &times; {nights})
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {formatMoney(roomSubtotal)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/75">
                    Ze&rsquo;s &ldquo;No-Stress&rdquo; Booking Fee
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {formatMoney(zeLazinessFee)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/75">
                    {activePayment.shortLabel} adjustment (
                    {activePayment.feeRate === 0
                      ? '0%'
                      : `+${Math.round(activePayment.feeRate * 100)}%`}
                    )
                  </dt>
                  <dd
                    className={`font-mono font-medium tabular-nums ${
                      paymentAdjustment === 0 ? 'text-[#6CE095]' : 'text-[#FFE066]'
                    }`}
                  >
                    {paymentAdjustment === 0
                      ? formatMoney(0)
                      : `+${formatMoney(paymentAdjustment)}`}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-white/80">Total Hotel Estimate</span>
                <span className="font-mono text-3xl font-semibold text-[#FFE066] tabular-nums">
                  {formatMoney(grandTotal)}
                </span>
              </div>
              <p className="mt-2 text-xs text-white/65">
                Scrooge McDuck&rsquo;s #1 dime is never valid tender for room or Samba tabs.
              </p>

              <button
                type="button"
                onClick={onApplyToBooking}
                className="mt-6 w-full px-5 py-3 text-sm font-semibold text-[#13221C] bg-[#FFD43B] hover:bg-[#FFE066] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13221C] focus-visible:ring-[#FFD43B]"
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
