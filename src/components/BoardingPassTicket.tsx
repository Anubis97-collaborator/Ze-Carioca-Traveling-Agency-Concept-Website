import {
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  HardDriveUpload,
  MapPin,
  Plane,
  Printer,
  RotateCcw,
  Stamp,
  TrainFront,
  Trees,
  Users,
} from 'lucide-react';
import { MixedPartyCharacterLine } from '../data/travelData';
import { GoogleSignInButton } from './GoogleSignInButton';

export interface TripScheduleStep {
  id: string;
  dayRange: string;
  region: 'departure' | 'brazil' | 'transit' | 'mexico' | 'return';
  location: string;
  title: string;
  detail: string;
  transportMode: string;
}

export interface PrintableBoardingReceipt {
  reference: string;
  issuedAtLabel: string;
  travelerName: string;
  email: string;
  departureDate: string;
  returnDate: string;
  totalDays: number;
  travelers: number;
  currency: 'USD' | 'BRL';
  rosterSummaryText: string;
  characterLines: MixedPartyCharacterLine[];
  packageTitle: string;
  packageCode: string | null;
  brazilRoute: string | null;
  hotelName: string | null;
  hotelNights: number;
  mexicoLegTitle: string | null;
  mexicoWingLabel: string | null;
  mexicoFlightSummary: string | null;
  mexicoStayName: string | null;
  mexicoStayNights: number;
  isYucatanWing: boolean;
  yucatanActivitiesCount: number;
  mexicoPaymentLabel: string;
  mexicoPaymentBreakdown: string | null;
  mexicoHotelTaxesAndCustomsFormatted: string | null;
  rateAdjustmentAmount: number;
  rateAdjustmentFormatted: string | null;
  mexicoBirdFeeCount: number;
  waivedGuestsCount: number;
  paymentLabel: string | null;
  tourGuideLabel: string;
  rochaVazPerkLabel: string | null;
  rochaVazAddonFormatted: string | null;
  notes: string;
  totalFormatted: string;
  scheduleSteps: TripScheduleStep[];
}

interface BoardingPassTicketProps {
  receipt: PrintableBoardingReceipt;
  formatMoney: (amount: number) => string;
  isDriveConnected: boolean;
  isDriveSigningIn: boolean;
  isSavingReceipt: boolean;
  receiptDriveMessage: string | null;
  onDriveSignIn?: () => void;
  onSaveToDrive: () => Promise<void>;
  onModify: () => void;
}

export function BoardingPassTicket({
  receipt,
  formatMoney,
  isDriveConnected,
  isDriveSigningIn,
  isSavingReceipt,
  receiptDriveMessage,
  onDriveSignIn,
  onSaveToDrive,
  onModify,
}: BoardingPassTicketProps) {
  const handlePrint = () => {
    window.print();
  };

  const renderStepIcon = (region: TripScheduleStep['region'], transportMode: string) => {
    if (transportMode.toLowerCase().includes('rail') || transportMode.toLowerCase().includes('train')) {
      return <TrainFront className="w-3.5 h-3.5 text-[#164E36] shrink-0" aria-hidden="true" />;
    }
    if (region === 'departure' || region === 'transit' || region === 'return') {
      return <Plane className="w-3.5 h-3.5 text-[#B84724] shrink-0" aria-hidden="true" />;
    }
    if (region === 'brazil') {
      return <Building2 className="w-3.5 h-3.5 text-[#164E36] shrink-0" aria-hidden="true" />;
    }
    return receipt.isYucatanWing ? (
      <Trees className="w-3.5 h-3.5 text-[#164E36] shrink-0" aria-hidden="true" />
    ) : (
      <Compass className="w-3.5 h-3.5 text-[#B84724] shrink-0" aria-hidden="true" />
    );
  };

  return (
    <div className="space-y-5">
      {/* Confirmation Banner (hidden on print so the boarding pass stays crisp) */}
      <div className="print:hidden flex items-start gap-3.5 pb-4 border-b-[1.5px] border-[#1B2B20]">
        <CheckCircle2
          className="w-7 h-7 text-[#164E36] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#164E36] mb-1">
            Inquiry Confirmed · Boarding Pass Issued · {receipt.reference}
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
            Bem-vindo &amp; Bienvenidos, {receipt.travelerName}!
          </h3>
          <p className="mt-1.5 text-sm text-[#425246]">
            Ze Carioca and Panchito have stamped your 1940s passenger manifest and printable boarding pass for{' '}
            <span className="font-semibold text-[#1B2B20]">{receipt.email}</span>.
          </p>
        </div>
      </div>

      {/* Printable 1940s Boarding Pass & Perforated Stub */}
      <article
        aria-label="Printable Three Caballeros 1940s Boarding Pass"
        className="printable-boarding-pass border-2 border-[#1B2B20] bg-[#FAF7F0] text-[#1B2B20] shadow-[5px_5px_0_#1B2B20]"
      >
        {/* Top Charter Header Strip */}
        <div className="bg-[#1B2B20] text-[#F8F5EE] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1B2B20]">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/assets/aistudio/image_c42046c3.png"
              alt="Ze Carioca crest"
              className="w-9 h-9 object-contain bg-[#FAF7F0] border border-[#DDAA33] p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#DDAA33]">
                The Three Caballeros Charter Desk · Est. 1942
              </p>
              <p className="font-display text-lg sm:text-xl font-bold leading-tight text-white truncate">
                Ze Carioca Traveling Agency · Official Boarding Pass
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#D7E6DB]">
              Manifest Ref
            </span>
            <span className="font-mono text-base font-bold text-[#DDAA33] tabular-nums">
              {receipt.reference}
            </span>
          </div>
        </div>

        {/* Route Banner */}
        <div className="bg-[#EFE9DB] px-4 sm:px-6 py-3 border-b-[1.5px] border-[#1B2B20] grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <span className="block font-mono text-[10px] uppercase text-[#425246]">
              Lead Passenger
            </span>
            <span className="font-mono text-xs sm:text-sm font-bold text-[#1B2B20] break-words">
              {receipt.travelerName}
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase text-[#425246]">
              Origin Hub
            </span>
            <span className="font-mono text-xs sm:text-sm font-bold text-[#1B2B20]">
              Duckburg (DBK)
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase text-[#425246]">
              Travel Dates
            </span>
            <span className="font-mono text-xs font-bold text-[#164E36] tabular-nums">
              {receipt.departureDate} &rarr; {receipt.returnDate}
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase text-[#425246]">
              Total Party &amp; Span
            </span>
            <span className="font-mono text-xs sm:text-sm font-bold text-[#1B2B20] tabular-nums">
              {receipt.travelers} Guest{receipt.travelers === 1 ? '' : 's'} · {receipt.totalDays}D
            </span>
          </div>
        </div>

        {/* Main Ticket Body + Perforated Stub */}
        <div className="grid md:grid-cols-12">
          {/* Left Main Boarding Ticket (8 cols) */}
          <div className="md:col-span-8 p-4 sm:p-5 space-y-5 md:border-r-2 md:border-dashed md:border-[#1B2B20]">
            {/* Destinations & Hotels Grid */}
            <dl className="grid sm:grid-cols-2 gap-3.5 text-xs pb-4 border-b border-[#1B2B20]/20">
              <div>
                <dt className="font-mono text-[10px] uppercase text-[#425246]">
                  Brazil Wing
                </dt>
                <dd className="mt-0.5 font-semibold text-[#1B2B20]">
                  {receipt.packageCode ? `[${receipt.packageCode}] ` : ''}
                  {receipt.packageTitle}
                </dd>
                {receipt.hotelName && (
                  <p className="mt-0.5 font-mono text-[11px] text-[#164E36]">
                    {receipt.hotelName} · {receipt.hotelNights}N ({receipt.paymentLabel})
                  </p>
                )}
                <p className="mt-0.5 font-mono text-[10px] text-[#425246]">
                  Lead Guide: <strong className="text-[#1B2B20]">{receipt.tourGuideLabel}</strong>
                </p>
                {receipt.rochaVazPerkLabel && (
                  <p className="mt-0.5 font-mono text-[10px] text-[#B84724]">
                    Patron Tie-In: <strong className="text-[#1B2B20]">{receipt.rochaVazPerkLabel}</strong>
                  </p>
                )}
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase text-[#425246]">
                  Mexico Wing &amp; Carrier
                </dt>
                <dd className="mt-0.5 font-semibold text-[#1B2B20]">
                  {receipt.mexicoLegTitle
                    ? `${receipt.mexicoWingLabel} · ${receipt.mexicoLegTitle}`
                    : 'Not added (Brazil Only)'}
                </dd>
                {receipt.mexicoStayName && (
                  <p className="mt-0.5 font-mono text-[11px] text-[#B84724]">
                    {receipt.mexicoStayName} · {receipt.mexicoStayNights}N
                  </p>
                )}
                {receipt.mexicoFlightSummary && (
                  <p className="mt-0.5 font-mono text-[10px] text-[#425246]">
                    Flight: {receipt.mexicoFlightSummary}
                  </p>
                )}
              </div>
            </dl>

            {/* Mixed Duckburg Party Roster */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#B84724] inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  Mixed Duckburg Party Manifest
                </p>
                <span className="font-mono text-[10px] font-bold text-[#1B2B20]">
                  {receipt.rosterSummaryText}
                </span>
              </div>

              <div className="border border-[#1B2B20] bg-white divide-y divide-[#1B2B20]/15">
                {receipt.characterLines.map((line) => {
                  const pct = Math.round(line.zeMarkupRate * 100);
                  const isDiscount = line.netCharacterDelta < 0;
                  return (
                    <div
                      key={line.id}
                      className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-[#1B2B20]">
                          {line.count}x {line.name}
                        </span>
                        <span className="ml-2 font-mono text-[10px] text-[#425246]">
                          ({pct > 0 ? `+${pct}%` : `${pct}%`}{' '}
                          {line.birdTariffsWaived ? '· Bird Tariffs Waived' : '· Bird Tariffs Applied'})
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                          isDiscount
                            ? 'text-[#164E36]'
                            : line.netCharacterDelta > 0
                              ? 'text-[#B84724]'
                              : 'text-[#1B2B20]'
                        }`}
                      >
                        {line.netCharacterDelta === 0
                          ? formatMoney(0)
                          : `${line.netCharacterDelta > 0 ? '+' : ''}${formatMoney(
                              line.netCharacterDelta
                            )}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Day-by-Day Sequence on Pass */}
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#164E36] mb-2 inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                Day-by-Day Expedition Sequence
              </p>
              <ol className="space-y-1.5">
                {receipt.scheduleSteps.map((step) => (
                  <li
                    key={step.id}
                    className="flex items-start gap-2.5 text-xs bg-white border border-[#1B2B20]/30 px-2.5 py-2"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#B84724] whitespace-nowrap shrink-0 mt-0.5">
                      {step.dayRange}
                    </span>
                    {renderStepIcon(step.region, step.transportMode)}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#1B2B20] leading-snug">
                        {step.title}
                      </p>
                      <p className="text-[11px] text-[#425246] leading-snug">
                        <MapPin className="w-3 h-3 inline mr-1 -mt-0.5 text-[#164E36]" aria-hidden="true" />
                        {step.location} · {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {receipt.notes.trim() && (
              <div className="border border-[#1B2B20]/40 bg-white px-3 py-2 text-xs">
                <span className="font-mono text-[10px] font-bold uppercase text-[#425246] block">
                  Concierge Notes
                </span>
                <p className="mt-0.5 text-[#1B2B20] italic">{receipt.notes.trim()}</p>
              </div>
            )}
          </div>

          {/* Right Perforated Gate Stub (4 cols) */}
          <div className="md:col-span-4 bg-[#EFE9DB] p-4 sm:p-5 flex flex-col justify-between border-t-2 md:border-t-0 border-dashed border-[#1B2B20]">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1B2B20]/25">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#B84724]">
                  Gate Copy · Stub B
                </span>
                <span className="font-mono text-[10px] font-bold text-[#1B2B20] tabular-nums">
                  {receipt.reference}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#425246]">
                    Primary Charter Desk
                  </span>
                  <span className="font-mono font-bold text-[#1B2B20]">
                    Copacabana Posto 4 &rarr; DBK
                  </span>
                </div>

                {receipt.mexicoHotelTaxesAndCustomsFormatted && (
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-[#425246]">
                      CDMX Taxes &amp; Customs
                    </span>
                    <span className="font-mono font-bold text-[#B84724] tabular-nums">
                      {receipt.mexicoHotelTaxesAndCustomsFormatted} ({receipt.mexicoPaymentLabel})
                    </span>
                  </div>
                )}

                {receipt.rateAdjustmentFormatted && (
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-[#425246]">
                      Net Party Adjustment
                    </span>
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        receipt.rateAdjustmentAmount < 0 ? 'text-[#164E36]' : 'text-[#B84724]'
                      }`}
                    >
                      {receipt.rateAdjustmentAmount < 0 ? '-' : '+'}
                      {receipt.rateAdjustmentFormatted}
                    </span>
                  </div>
                )}

                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#425246]">
                    Bird Tariffs Summary
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#1B2B20]">
                    {receipt.waivedGuestsCount > 0 && receipt.mexicoBirdFeeCount > 0
                      ? `${receipt.waivedGuestsCount} waived · ${receipt.mexicoBirdFeeCount} tariff(s) on adults`
                      : receipt.waivedGuestsCount > 0
                        ? `Waived for ${receipt.waivedGuestsCount} guest(s)`
                        : `${receipt.mexicoBirdFeeCount} Mexico tariff(s)`}
                  </span>
                </div>

                {receipt.rochaVazPerkLabel && (
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-[#425246]">
                      Rocha Vaz Patronage
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#164E36]">
                      {receipt.rochaVazPerkLabel}
                      {receipt.rochaVazAddonFormatted ? ` (${receipt.rochaVazAddonFormatted})` : ''}
                    </span>
                  </div>
                )}
              </div>

              {/* Official Vintage Charter Stamp Box */}
              <div className="border-2 border-[#164E36] bg-white px-3 py-2.5 text-center rotate-[-1deg]">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#164E36]">
                  <Stamp className="w-3.5 h-3.5" aria-hidden="true" />
                  Caballeros Approved
                </div>
                <p className="mt-1 font-mono text-[10px] text-[#425246]">
                  Vila Xurupita Desk · Ze, Nestor &amp; Pedrao
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t-[1.5px] border-[#1B2B20]">
              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#425246]">
                Combined Fare Estimate ({receipt.currency})
              </span>
              <span className="block font-mono text-2xl sm:text-3xl font-bold text-[#164E36] tabular-nums mt-0.5">
                {receipt.totalFormatted}
              </span>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#425246] leading-tight">
                |||| ||| || |||| ||| || |||| · {receipt.reference} · {receipt.issuedAtLabel}
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Action Bar (hidden during print) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-xs italic text-[#425246]">
          *Return tickets to Duckburg remain subject to Samba and Posada duration.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={handlePrint}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B2B20]"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            Print / Save PDF
          </button>

          {isDriveConnected ? (
            <button
              type="button"
              disabled={isSavingReceipt}
              onClick={onSaveToDrive}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] disabled:opacity-60 border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HardDriveUpload className="w-4 h-4 text-[#164E36]" aria-hidden="true" />
              {isSavingReceipt ? 'Saving...' : 'Save to Google Drive'}
            </button>
          ) : (
            onDriveSignIn && (
              <GoogleSignInButton
                onClick={onDriveSignIn}
                isLoading={isDriveSigningIn}
                label="Sign in to save to Drive"
              />
            )
          )}

          <button
            type="button"
            onClick={onModify}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Modify Inquiry
          </button>
        </div>
      </div>

      {receiptDriveMessage && (
        <p className="print:hidden font-mono text-xs font-bold text-[#164E36]">
          {receiptDriveMessage}
        </p>
      )}
    </div>
  );
}
