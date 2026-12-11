import { Dispatch, FormEvent, RefObject, SetStateAction, useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  CreditCard,
  HardDriveUpload,
  Plane,
  Trees,
  Users,
} from 'lucide-react';
import { GoogleSignInButton } from './GoogleSignInButton';
import {
  calculateMexicoHotelBill,
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_AIRLINE_ROUTES,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_CABIN_CLASSES,
  MEXICO_CHECKED_BAG_FEE,
  MEXICO_DESTINATIONS,
  MEXICO_HOTELS_1940S,
  MEXICO_PAYMENT_METHODS,
  MexicoCabinId,
  MexicoFlightId,
  MexicoPaymentMethodId,
  PAYMENT_METHODS,
  PaymentMethodId,
  RIO_HOTELS_1940S,
  RIO_PACKAGES,
  RioPackage,
  YUCATAN_ACTIVITIES,
  YUCATAN_LODGES,
} from '../data/travelData';

interface BookingSectionProps {
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
  selectedHotelId: string;
  onSelectHotel: (id: string) => void;
  hotelNights: number;
  paymentMethodId: PaymentMethodId;
  onSelectPaymentMethod: (id: PaymentMethodId) => void;
  selectedMexicoId: string;
  onSelectMexico: (id: string) => void;
  selectedDuckburgGuest: DuckburgGuestId;
  onSelectDuckburgGuest: (id: DuckburgGuestId) => void;
  selectedYucatanLodgeId: string;
  onSelectYucatanLodge: (id: string) => void;
  yucatanNights: number;
  selectedYucatanActivityIds: string[];
  selectedMexicoHotelId: string;
  onSelectMexicoHotel: (id: string) => void;
  mexicoHotelNights: number;
  mexicoPaymentMethodId: MexicoPaymentMethodId;
  onSelectMexicoPaymentMethod: (id: MexicoPaymentMethodId) => void;
  selectedBirdFeeIds: string[];
  selectedMexicoFlightId: MexicoFlightId | '';
  onSelectMexicoFlight: (id: MexicoFlightId | '') => void;
  selectedMexicoCabinId: MexicoCabinId;
  onSelectMexicoCabin: (id: MexicoCabinId) => void;
  includeMexicoCheckedBag: boolean;
  onToggleMexicoCheckedBag: () => void;
  travelers: number;
  onTravelersChange: Dispatch<SetStateAction<number>>;
  currency: 'USD' | 'BRL';
  nameInputRef: RefObject<HTMLInputElement | null>;
  isDriveConnected?: boolean;
  isDriveSigningIn?: boolean;
  onDriveSignIn?: () => void;
  onSaveReceiptToDrive?: (fileName: string, content: string) => Promise<void>;
}

interface BookingReceipt {
  reference: string;
  travelerName: string;
  email: string;
  packageTitle: string;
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
  duckburgGuestName: string;
  zeMultiplierRate: number;
  rateAdjustmentAmount: number;
  rateAdjustmentFormatted: string | null;
  mexicoBirdFeeCount: number;
  paymentLabel: string | null;
  departureDate: string;
  travelers: number;
  totalFormatted: string;
}

export function BookingSection({
  selectedPackageId,
  onSelectPackage,
  selectedHotelId,
  onSelectHotel,
  hotelNights,
  paymentMethodId,
  onSelectPaymentMethod,
  selectedMexicoId,
  onSelectMexico,
  selectedDuckburgGuest,
  onSelectDuckburgGuest,
  selectedYucatanLodgeId,
  onSelectYucatanLodge,
  yucatanNights,
  selectedYucatanActivityIds,
  selectedMexicoHotelId,
  onSelectMexicoHotel,
  mexicoHotelNights,
  mexicoPaymentMethodId,
  onSelectMexicoPaymentMethod,
  selectedBirdFeeIds,
  selectedMexicoFlightId,
  onSelectMexicoFlight,
  selectedMexicoCabinId,
  onSelectMexicoCabin,
  includeMexicoCheckedBag,
  onToggleMexicoCheckedBag,
  travelers,
  onTravelersChange,
  currency,
  nameInputRef,
  isDriveConnected = false,
  isDriveSigningIn = false,
  onDriveSignIn,
  onSaveReceiptToDrive,
}: BookingSectionProps) {
  const [travelerName, setTravelerName] = useState('');
  const [email, setEmail] = useState('');
  const [departureDate, setDepartureDate] = useState('2027-02-14');
  const [notes, setNotes] = useState('');
  const [isSavingReceipt, setIsSavingReceipt] = useState(false);
  const [receiptDriveMessage, setReceiptDriveMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    date?: string;
    route?: string;
  }>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const convertUsd = (usd: number) => (currency === 'USD' ? usd : Math.round(usd * 5.62));

  const activePackage: RioPackage | null =
    selectedPackageId === ''
      ? null
      : RIO_PACKAGES.find((pkg) => pkg.id === selectedPackageId) || RIO_PACKAGES[0];
  const activeHotel =
    RIO_HOTELS_1940S.find((h) => h.id === selectedHotelId) || RIO_HOTELS_1940S[0];
  const activePayment =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) || PAYMENT_METHODS[0];

  const activeMexico =
    MEXICO_DESTINATIONS.find((dest) => dest.id === selectedMexicoId) || null;
  const isYucatanWing = activeMexico?.category === 'yucatan-mayan';

  const activeDuckburgProfile =
    DUCKBURG_GUEST_PROFILES.find((p) => p.id === selectedDuckburgGuest) ||
    DUCKBURG_GUEST_PROFILES[0];

  const activeYucatanLodge =
    YUCATAN_LODGES.find((l) => l.id === selectedYucatanLodgeId) || YUCATAN_LODGES[0];
  const activeYucatanActivities = YUCATAN_ACTIVITIES.filter((act) =>
    selectedYucatanActivityIds.includes(act.id)
  );

  const activeMexicoHotel =
    MEXICO_HOTELS_1940S.find((h) => h.id === selectedMexicoHotelId) || MEXICO_HOTELS_1940S[0];
  const activeMexicoPayment =
    MEXICO_PAYMENT_METHODS.find((m) => m.id === mexicoPaymentMethodId) ||
    MEXICO_PAYMENT_METHODS[0];

  const activeBirdFees = MEXICO_BIRD_SURCHARGES.filter((fee) =>
    selectedBirdFeeIds.includes(fee.id)
  );
  const activeMexicoFlight = selectedMexicoFlightId
    ? MEXICO_AIRLINE_ROUTES.find((r) => r.id === selectedMexicoFlightId) || null
    : null;
  const activeMexicoCabin =
    MEXICO_CABIN_CLASSES.find((c) => c.id === selectedMexicoCabinId) ||
    MEXICO_CABIN_CLASSES[0];

  const isDiscountTier = activeDuckburgProfile.zeMarkupRate < 0;

  // Rio calculations
  const packageUnit = activePackage
    ? currency === 'USD'
      ? activePackage.priceUsd
      : activePackage.priceBrl
    : 0;
  const packageSubtotal = packageUnit * travelers;
  const hotelUnit = activePackage
    ? currency === 'USD'
      ? activeHotel.nightlyUsd
      : activeHotel.nightlyBrl
    : 0;
  const hotelSubtotal = activePackage ? hotelUnit * hotelNights : 0;
  const zeFee = activePackage ? (currency === 'USD' ? 15 : 85) : 0;
  const paymentAdjustment = activePackage
    ? Math.round(hotelSubtotal * activePayment.feeRate)
    : 0;
  const brazilRateDiscount =
    isDiscountTier && activePackage
      ? Math.round(packageSubtotal * activeDuckburgProfile.zeMarkupRate)
      : 0;

  // Mexico calculations
  const mexicoUnit = activeMexico ? convertUsd(activeMexico.priceUsd) : 0;
  const mexicoSubtotal = mexicoUnit * travelers;

  const yucatanStaySubtotal =
    activeMexico && isYucatanWing
      ? convertUsd(activeYucatanLodge.nightlyUsd) * yucatanNights
      : 0;
  const yucatanActivitiesSubtotal =
    activeMexico && isYucatanWing
      ? activeYucatanActivities.reduce(
          (sum, act) => sum + convertUsd(act.priceUsd),
          0
        ) * travelers
      : 0;

  const mexicoCdmxHotelBill =
    activeMexico && !isYucatanWing
      ? calculateMexicoHotelBill({
          nightlyRate: convertUsd(activeMexicoHotel.nightlyUsd),
          nights: mexicoHotelNights,
          paymentMethod: activeMexicoPayment,
          guestProfile: activeDuckburgProfile,
          partySize: travelers,
          customsFixedInCurrency: convertUsd(activeMexicoPayment.customsFixedUsd),
          characterCustomsPerGuestInCurrency: convertUsd(
            activeDuckburgProfile.hotelCustomsFeeUsd
          ),
        })
      : null;

  const mexicoCdmxHotelSubtotal = mexicoCdmxHotelBill
    ? mexicoCdmxHotelBill.roomBase
    : 0;
  const mexicoCdmxTaxesAndCustomsSubtotal = mexicoCdmxHotelBill
    ? mexicoCdmxHotelBill.totalTaxesAndCustoms
    : 0;

  const birdFeeSubtotal =
    activeMexico && !activeDuckburgProfile.birdTariffsWaived
      ? activeBirdFees.reduce((sum, fee) => sum + convertUsd(fee.feeUsd), 0) * travelers
      : 0;
  const guestExclusiveSubtotal = activeMexico
    ? activeDuckburgProfile.exclusiveFees.reduce(
        (sum, fee) => sum + convertUsd(fee.feeUsd),
        0
      ) * travelers
    : 0;

  const mexicoMultiplierBase = activeMexico
    ? isDiscountTier
      ? isYucatanWing
        ? mexicoSubtotal + yucatanStaySubtotal + yucatanActivitiesSubtotal
        : mexicoSubtotal
      : isYucatanWing
        ? mexicoSubtotal +
          yucatanStaySubtotal +
          yucatanActivitiesSubtotal +
          birdFeeSubtotal +
          guestExclusiveSubtotal
        : mexicoSubtotal + birdFeeSubtotal + guestExclusiveSubtotal
    : 0;

  const zeGuestMultiplierAmount = Math.round(
    mexicoMultiplierBase * activeDuckburgProfile.zeMarkupRate
  );

  // Mexico airline calculations (DBK -> MEX/CUN/GDL/VER)
  const mexicoFlightBaseSubtotal =
    activeMexico && activeMexicoFlight
      ? convertUsd(activeMexicoFlight.baseFareUsd + activeMexicoCabin.addonUsd) *
        travelers
      : 0;
  const mexicoFlightBagSubtotal =
    activeMexico &&
    activeMexicoFlight &&
    !activeMexicoCabin.includesCheckedBag &&
    includeMexicoCheckedBag
      ? convertUsd(MEXICO_CHECKED_BAG_FEE.usd) * travelers
      : 0;
  const mexicoFlightTaxesSubtotal =
    activeMexico && activeMexicoFlight
      ? convertUsd(
          activeMexicoFlight.duckburgTaxUsd +
            activeMexicoFlight.tuaAirportFeeUsd +
            activeMexicoFlight.fuelNavigationUsd
        ) * travelers
      : 0;
  const mexicoFlightRateAdjustment =
    activeMexico && activeMexicoFlight
      ? Math.round(mexicoFlightBaseSubtotal * activeDuckburgProfile.zeMarkupRate)
      : 0;
  const mexicoFlightTotalBeforeAdjustment =
    mexicoFlightBaseSubtotal + mexicoFlightBagSubtotal + mexicoFlightTaxesSubtotal;

  const mexicoCombinedMultiplierAmount =
    zeGuestMultiplierAmount +
    mexicoFlightRateAdjustment +
    (mexicoCdmxHotelBill ? mexicoCdmxHotelBill.characterRoomAdjustment : 0);
  const totalMexicoAdjustment =
    birdFeeSubtotal + guestExclusiveSubtotal + mexicoCombinedMultiplierAmount;
  const totalCombinedAdjustment = brazilRateDiscount + totalMexicoAdjustment;

  const totalEstimate =
    packageSubtotal +
    hotelSubtotal +
    zeFee +
    paymentAdjustment +
    brazilRateDiscount +
    mexicoSubtotal +
    yucatanStaySubtotal +
    yucatanActivitiesSubtotal +
    mexicoCdmxHotelSubtotal +
    mexicoCdmxTaxesAndCustomsSubtotal +
    mexicoFlightTotalBeforeAdjustment +
    totalMexicoAdjustment;

  const formatMoney = (amount: number) => {
    const absAmount = Math.abs(amount);
    const formatted =
      currency === 'USD'
        ? `$${absAmount.toLocaleString('en-US')}`
        : `R$ ${absAmount.toLocaleString('en-US')}`;
    return amount < 0 ? `-${formatted}` : formatted;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: {
      name?: string;
      email?: string;
      date?: string;
      route?: string;
    } = {};

    if (!travelerName.trim()) {
      nextErrors.name = 'Please enter your name for the Duckburg passenger manifest.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address for your itinerary.';
    }

    if (!departureDate) {
      nextErrors.date = 'Select your preferred departure date.';
    }

    if (!activePackage && !activeMexico) {
      nextErrors.route =
        'Select at least one Brazil or Mexico tour package to generate your manifest.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setReceiptDriveMessage(null);
    const refNumber = `ZC-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      reference: refNumber,
      travelerName: travelerName.trim(),
      email: email.trim(),
      packageTitle: activePackage ? activePackage.title : 'Pure Mexico Only (No Rio Leg)',
      hotelName: activePackage ? activeHotel.name : null,
      hotelNights,
      mexicoLegTitle: activeMexico ? activeMexico.title : null,
      mexicoWingLabel: activeMexico ? activeMexico.wingLabel : null,
      mexicoFlightSummary:
        activeMexico && activeMexicoFlight
          ? `${activeMexicoFlight.airlineName} ${activeMexicoFlight.flightCode} (DBK -> ${activeMexicoFlight.airportCode} · ${activeMexicoCabin.shortLabel})`
          : null,
      mexicoStayName: activeMexico
        ? isYucatanWing
          ? activeYucatanLodge.name
          : activeMexicoHotel.name
        : null,
      mexicoStayNights: isYucatanWing ? yucatanNights : mexicoHotelNights,
      isYucatanWing: Boolean(isYucatanWing),
      yucatanActivitiesCount: isYucatanWing ? activeYucatanActivities.length : 0,
      mexicoPaymentLabel: activeMexicoPayment.shortLabel,
      mexicoPaymentBreakdown: mexicoCdmxHotelBill
        ? activeMexicoPayment.taxBreakdownLabel
        : null,
      mexicoHotelTaxesAndCustomsFormatted: mexicoCdmxHotelBill
        ? `+${formatMoney(mexicoCdmxHotelBill.totalTaxesAndCustoms)}`
        : null,
      duckburgGuestName: activeDuckburgProfile.name,
      zeMultiplierRate: activeDuckburgProfile.zeMarkupRate,
      rateAdjustmentAmount: totalCombinedAdjustment,
      rateAdjustmentFormatted:
        totalCombinedAdjustment !== 0 ? formatMoney(Math.abs(totalCombinedAdjustment)) : null,
      mexicoBirdFeeCount:
        activeMexico && !activeDuckburgProfile.birdTariffsWaived
          ? activeBirdFees.length
          : 0,
      paymentLabel: activePackage ? activePayment.shortLabel : null,
      departureDate,
      travelers,
      totalFormatted: formatMoney(totalEstimate),
    });
  };

  const handleSaveConfirmedReceipt = async () => {
    if (!receipt || !onSaveReceiptToDrive) return;
    setIsSavingReceipt(true);
    setReceiptDriveMessage(null);
    const lines = [
      'ZE CARIOCA TRAVELING AGENCY — PASSENGER MANIFEST',
      `Reference: ${receipt.reference}`,
      `Traveler: ${receipt.travelerName} (${receipt.email})`,
      `Departure Date: ${receipt.departureDate}`,
      `Party Size: ${receipt.travelers} Guest(s)`,
      `Pricing Tier: ${receipt.duckburgGuestName} (${
        receipt.zeMultiplierRate < 0
          ? `${Math.round(receipt.zeMultiplierRate * 100)}% Courtesy / Family Savings`
          : receipt.zeMultiplierRate > 0
            ? `+${Math.round(receipt.zeMultiplierRate * 100)}% Ze Gouge Tier`
            : 'Standard 0% Multiplier'
      })`,
      '--------------------------------------------------',
      `Brazil Package: ${receipt.packageTitle}`,
      receipt.hotelName
        ? `1940s Rio Hotel: ${receipt.hotelName} (${receipt.hotelNights} nights)`
        : '1940s Rio Hotel: None',
      receipt.mexicoLegTitle
        ? `Mexico Wing & Route: ${receipt.mexicoWingLabel} · ${receipt.mexicoLegTitle}`
        : 'Mexico Leg: None',
      receipt.mexicoFlightSummary
        ? `Mexico Flight: ${receipt.mexicoFlightSummary}`
        : 'Mexico Flight: Own transport / Land-only',
      receipt.mexicoStayName
        ? `Mexico Stay: ${receipt.mexicoStayName} (${receipt.mexicoStayNights} nights)`
        : 'Mexico Stay: None',
      receipt.mexicoHotelTaxesAndCustomsFormatted
        ? `CDMX Hotel Taxes & Payment Customs (${receipt.mexicoPaymentLabel} · ${receipt.mexicoPaymentBreakdown}): ${receipt.mexicoHotelTaxesAndCustomsFormatted}`
        : '',
      receipt.rateAdjustmentFormatted
        ? receipt.rateAdjustmentAmount < 0
          ? `Women, Kids & Family Savings (${receipt.duckburgGuestName} · ${Math.round(
              receipt.zeMultiplierRate * 100
            )}%): -${receipt.rateAdjustmentFormatted}`
          : `Ze Duckburg Billing (${receipt.duckburgGuestName} · +${Math.round(
              receipt.zeMultiplierRate * 100
            )}%): +${receipt.rateAdjustmentFormatted}`
        : '',
      '--------------------------------------------------',
      `Combined Estimate: ${receipt.totalFormatted}`,
    ].filter(Boolean);

    try {
      const fileName = `ze-carioca-manifest-${receipt.reference.toLowerCase()}.txt`;
      await onSaveReceiptToDrive(fileName, lines.join('\n'));
      setReceiptDriveMessage(`Saved "${fileName}" inside Google Drive -> Ze Carioca Itineraries.`);
    } catch (err) {
      setReceiptDriveMessage(
        err instanceof Error ? err.message : 'Unable to save manifest to Google Drive.'
      );
    } finally {
      setIsSavingReceipt(false);
    }
  };

  const womenChildrenTiers = DUCKBURG_GUEST_PROFILES.filter(
    (p) => p.rateCategory === 'women-children'
  );
  const familyTiers = DUCKBURG_GUEST_PROFILES.filter(
    (p) => p.rateCategory === 'family'
  );
  const adultDuckburgTiers = DUCKBURG_GUEST_PROFILES.filter(
    (p) => p.rateCategory === 'gouge'
  );

  return (
    <section
      id="book"
      className="py-16 md:py-20 border-t-[1.5px] border-[#1B2B20] bg-[#EFE9DB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            07 · Reservations &amp; Departures
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
            Reserve your Three Caballeros itinerary
          </h2>
          <p className="mt-3 text-base text-[#425246] leading-relaxed">
            Pick a Brazil escape, add any of the 3 Mexico wings, and choose your traveler pricing tier—from Daisy Duck&rsquo;s ladies&rsquo; rate, Huey, Dewey &amp; Louie&rsquo;s youth fare, Goofy &amp; Max or Mickey&rsquo;s family bundles, to Donald &amp; Scrooge&rsquo;s classic Duckburg tab.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="lg:col-span-7 bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8 min-w-0">
            {receipt ? (
              <div className="py-4">
                <div className="flex items-start gap-3.5 pb-6 border-b-[1.5px] border-[#1B2B20]">
                  <CheckCircle2
                    className="w-7 h-7 text-[#164E36] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#164E36] mb-1">
                      Inquiry Confirmed · Reference {receipt.reference}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
                      Bem-vindo &amp; Bienvenidos, {receipt.travelerName}!
                    </h3>
                    <p className="mt-2 text-sm text-[#425246]">
                      Ze Carioca and Panchito have prepared your provisional passenger manifest and itinerary summary for{' '}
                      <span className="font-semibold text-[#1B2B20]">{receipt.email}</span>.
                    </p>
                  </div>
                </div>

                <dl className="grid sm:grid-cols-2 gap-4 py-6 border-b-[1.5px] border-[#1B2B20] text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#425246]">Brazil Package</dt>
                    <dd className="mt-1 font-semibold text-[#1B2B20]">{receipt.packageTitle}</dd>
                  </div>
                  {receipt.hotelName && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#425246]">1940s Rio Hotel</dt>
                      <dd className="mt-1 font-semibold text-[#1B2B20]">
                        {receipt.hotelName} ({receipt.hotelNights} nights)
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#425246]">Mexico Wing &amp; Route</dt>
                    <dd className="mt-1 font-semibold text-[#1B2B20]">
                      {receipt.mexicoLegTitle
                        ? `${receipt.mexicoWingLabel} · ${receipt.mexicoLegTitle}`
                        : 'Brazil Only'}
                    </dd>
                  </div>
                  {receipt.mexicoFlightSummary && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#425246]">Mexico Airline (from DBK)</dt>
                      <dd className="mt-1 font-semibold text-[#1B2B20]">
                        {receipt.mexicoFlightSummary}
                      </dd>
                    </div>
                  )}
                  {receipt.mexicoStayName && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#425246]">
                        {receipt.isYucatanWing
                          ? 'Yucatan Jungle Hotel / Lodge'
                          : '1940s CDMX Hotel'}
                      </dt>
                      <dd className="mt-1 font-semibold text-[#1B2B20]">
                        {receipt.mexicoStayName} ({receipt.mexicoStayNights} nights
                        {receipt.isYucatanWing
                          ? ` · ${receipt.yucatanActivitiesCount} activities`
                          : ` · ${receipt.mexicoPaymentLabel}`}
                        )
                      </dd>
                    </div>
                  )}
                  {receipt.mexicoHotelTaxesAndCustomsFormatted && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#425246]">
                        CDMX Hotel Taxes &amp; Customs ({receipt.mexicoPaymentLabel})
                      </dt>
                      <dd className="mt-1 font-mono font-bold text-[#B84724] tabular-nums">
                        {receipt.mexicoHotelTaxesAndCustomsFormatted}
                      </dd>
                      {receipt.mexicoPaymentBreakdown && (
                        <p className="mt-0.5 text-[11px] text-[#425246]">
                          {receipt.mexicoPaymentBreakdown}
                        </p>
                      )}
                    </div>
                  )}
                  {receipt.rateAdjustmentFormatted && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#425246]">
                        {receipt.rateAdjustmentAmount < 0
                          ? `Courtesy / Family Savings (${receipt.duckburgGuestName} · ${Math.round(
                              receipt.zeMultiplierRate * 100
                            )}%)`
                          : `Ze’s Duckburg Billing (${receipt.duckburgGuestName} · +${Math.round(
                              receipt.zeMultiplierRate * 100
                            )}%)`}
                      </dt>
                      <dd
                        className={`mt-1 font-mono font-bold tabular-nums ${
                          receipt.rateAdjustmentAmount < 0
                            ? 'text-[#164E36]'
                            : 'text-[#B84724]'
                        }`}
                      >
                        {receipt.rateAdjustmentAmount < 0 ? '-' : '+'}
                        {receipt.rateAdjustmentFormatted}
                      </dd>
                    </div>
                  )}
                  {receipt.paymentLabel && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#425246]">Brazil Payment Preference</dt>
                      <dd className="mt-1 font-semibold text-[#1B2B20]">{receipt.paymentLabel}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#425246]">Departure Date</dt>
                    <dd className="mt-1 font-mono font-semibold text-[#1B2B20] tabular-nums">
                      {receipt.departureDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#425246]">Combined Estimate ({receipt.travelers}x)</dt>
                    <dd className="mt-1 font-mono text-lg font-bold text-[#164E36] tabular-nums">
                      {receipt.totalFormatted}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs italic text-[#425246]">
                    *Return tickets to Duckburg remain subject to Samba and Posada duration.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    {isDriveConnected ? (
                      <button
                        type="button"
                        disabled={isSavingReceipt}
                        onClick={handleSaveConfirmedReceipt}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] disabled:opacity-60 border-[1.5px] border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer"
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
                      onClick={() => setReceipt(null)}
                      className="w-full sm:w-auto text-center px-4 py-2.5 min-h-[42px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
                    >
                      Modify Inquiry
                    </button>
                  </div>
                </div>
                {receiptDriveMessage && (
                  <p className="mt-3 font-mono text-xs font-bold text-[#164E36]">
                    {receiptDriveMessage}
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="traveler-name"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Traveler Full Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="traveler-name"
                      type="text"
                      required
                      value={travelerName}
                      onChange={(e) => {
                        setTravelerName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g., Donald Duck or Scrooge McDuck"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B84724]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="traveler-email"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="traveler-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="traveler@duckburg.org"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B84724]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="package-select"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Brazil Experience Package
                    </label>
                    <select
                      id="package-select"
                      value={activePackage ? activePackage.id : ''}
                      onChange={(e) => {
                        onSelectPackage(e.target.value);
                        if (errors.route) setErrors((prev) => ({ ...prev, route: undefined }));
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                    >
                      <option value="">
                        None — Pure Mexico Only (Skip Rio Package &amp; Hotel)
                      </option>
                      {RIO_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} ({pkg.durationDays}d · {formatMoney(currency === 'USD' ? pkg.priceUsd : pkg.priceBrl)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mexico-select"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Mexico Wing (Colonial · Aztec · Mayan)
                    </label>
                    <select
                      id="mexico-select"
                      value={selectedMexicoId}
                      onChange={(e) => {
                        onSelectMexico(e.target.value);
                        if (errors.route) setErrors((prev) => ({ ...prev, route: undefined }));
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                    >
                      <option value="">None — Brazil Only</option>
                      {MEXICO_DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.id}>
                          [{dest.wingLabel}] {dest.title} ({dest.durationDays}d · {formatMoney(convertUsd(dest.priceUsd))})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {errors.route && (
                  <p role="alert" className="text-xs font-semibold text-[#B84724]">
                    {errors.route}
                  </p>
                )}

                {activePackage && (
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="hotel-select"
                        className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                      >
                        1940s Rio Hotel ({hotelNights} nights)
                      </label>
                      <select
                        id="hotel-select"
                        value={activeHotel.id}
                        onChange={(e) => onSelectHotel(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                      >
                        {RIO_HOTELS_1940S.map((hotel) => (
                          <option key={hotel.id} value={hotel.id}>
                            {hotel.name} ({formatMoney(currency === 'USD' ? hotel.nightlyUsd : hotel.nightlyBrl)}/night)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="payment-select"
                        className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                      >
                        Rio Hotel Payment (Ze Rules)
                      </label>
                      <select
                        id="payment-select"
                        value={activePayment.id}
                        onChange={(e) => onSelectPaymentMethod(e.target.value as PaymentMethodId)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                      >
                        {PAYMENT_METHODS.map((method) => (
                          <option key={method.id} value={method.id}>
                            {method.shortLabel} ({method.feeRate === 0 ? '0% fee' : `+${Math.round(method.feeRate * 100)}%`})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="duckburg-guest-select"
                    className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                  >
                    Traveler Pricing Tier (Women · Children · Family Bundles · Duckburg)
                  </label>
                  <select
                    id="duckburg-guest-select"
                    value={activeDuckburgProfile.id}
                    onChange={(e) =>
                      onSelectDuckburgGuest(e.target.value as DuckburgGuestId)
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                  >
                    <optgroup label="Women &amp; Children Courtesy Rates (0% Ze Gouge)">
                      {womenChildrenTiers.map((profile) => (
                        <option key={profile.id} value={profile.id}>
                          {profile.name} ({Math.round(profile.zeMarkupRate * 100)}% discount · {profile.partyComposition})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Disney Family Bundles (0% Ze Gouge)">
                      {familyTiers.map((profile) => (
                        <option key={profile.id} value={profile.id}>
                          {profile.name} ({Math.round(profile.zeMarkupRate * 100)}% family pack · {profile.partyComposition})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Classic Duckburg Adult Tiers">
                      {adultDuckburgTiers.map((profile) => (
                        <option key={profile.id} value={profile.id}>
                          {profile.name} (
                          {profile.zeMarkupRate > 0
                            ? `+${Math.round(profile.zeMarkupRate * 100)}% Ze tier`
                            : '0% standard multiplier'}
                          )
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <p className="mt-1.5 font-mono text-[11px] text-[#425246]">
                    <span
                      className={`font-bold ${
                        isDiscountTier ? 'text-[#164E36]' : 'text-[#1B2B20]'
                      }`}
                    >
                      {activeDuckburgProfile.zeMarkupLabel}
                    </span>{' '}
                    · Party: {activeDuckburgProfile.partyComposition}
                  </p>
                </div>

                {activeMexico && (
                  <div className="space-y-5 pt-4 border-t-[1.5px] border-[#1B2B20]">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="mexico-flight-select"
                          className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                        >
                          Flight from Duckburg (DBK) to Mexico
                        </label>
                        <select
                          id="mexico-flight-select"
                          value={selectedMexicoFlightId}
                          onChange={(e) =>
                            onSelectMexicoFlight(e.target.value as MexicoFlightId | '')
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                        >
                          <option value="">
                            Land-Only (Own Serape / Already in Mexico)
                          </option>
                          {MEXICO_AIRLINE_ROUTES.map((route) => (
                            <option key={route.id} value={route.id}>
                              {route.airportCode} · {route.airlineName} {route.flightCode} ({formatMoney(convertUsd(route.baseFareUsd))} + taxes)
                            </option>
                          ))}
                        </select>
                      </div>

                      {activeMexicoFlight && (
                        <div>
                          <label
                            htmlFor="mexico-cabin-select"
                            className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                          >
                            Flight Cabin &amp; Checked Bag
                          </label>
                          <select
                            id="mexico-cabin-select"
                            value={activeMexicoCabin.id}
                            onChange={(e) =>
                              onSelectMexicoCabin(e.target.value as MexicoCabinId)
                            }
                            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                          >
                            {MEXICO_CABIN_CLASSES.map((cabin) => (
                              <option key={cabin.id} value={cabin.id}>
                                {cabin.label} ({cabin.addonUsd === 0 ? '+$0' : `+${formatMoney(convertUsd(cabin.addonUsd))}`})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    {activeMexicoFlight && !activeMexicoCabin.includesCheckedBag && (
                      <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] cursor-pointer text-xs text-[#1B2B20]">
                        <span>
                          Include {MEXICO_CHECKED_BAG_FEE.label} (+
                          {formatMoney(convertUsd(MEXICO_CHECKED_BAG_FEE.usd))}/guest)
                        </span>
                        <input
                          type="checkbox"
                          checked={includeMexicoCheckedBag}
                          onChange={onToggleMexicoCheckedBag}
                          className="w-4 h-4 accent-[#164E36]"
                        />
                      </label>
                    )}

                    {isYucatanWing ? (
                      <div>
                        <label
                          htmlFor="yucatan-lodge-select"
                          className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                        >
                          Yucatan Jungle Hotel / Rest House ({yucatanNights} nights)
                        </label>
                        <select
                          id="yucatan-lodge-select"
                          value={activeYucatanLodge.id}
                          onChange={(e) => onSelectYucatanLodge(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                        >
                          {YUCATAN_LODGES.map((lodge) => (
                            <option key={lodge.id} value={lodge.id}>
                              {lodge.name} ({formatMoney(convertUsd(lodge.nightlyUsd))}/night)
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="mexico-hotel-select"
                            className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                          >
                            1940s CDMX Hotel ({mexicoHotelNights} nights)
                          </label>
                          <select
                            id="mexico-hotel-select"
                            value={activeMexicoHotel.id}
                            onChange={(e) => onSelectMexicoHotel(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#B84724] focus:ring-2 focus:ring-[#B84724]/20"
                          >
                            {MEXICO_HOTELS_1940S.map((hotel) => (
                              <option key={hotel.id} value={hotel.id}>
                                {hotel.name} ({formatMoney(convertUsd(hotel.nightlyUsd))}/night)
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="mexico-payment-select"
                            className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                          >
                            Mexico Hotel Payment, Taxes &amp; Customs
                          </label>
                          <select
                            id="mexico-payment-select"
                            value={activeMexicoPayment.id}
                            onChange={(e) =>
                              onSelectMexicoPaymentMethod(e.target.value as MexicoPaymentMethodId)
                            }
                            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#B84724] focus:ring-2 focus:ring-[#B84724]/20"
                          >
                            {MEXICO_PAYMENT_METHODS.map((method) => (
                              <option key={method.id} value={method.id}>
                                {method.shortLabel} ({method.taxBreakdownLabel})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="departure-date"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Preferred Departure
                    </label>
                    <input
                      id="departure-date"
                      type="date"
                      value={departureDate}
                      onChange={(e) => {
                        setDepartureDate(e.target.value);
                        if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2 font-mono text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B84724]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="party-size"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Travelers
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease travelers"
                        onClick={() => onTravelersChange((n) => Math.max(1, n - 1))}
                        className="w-11 h-11 flex items-center justify-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-base font-bold text-[#1B2B20] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
                      >
                        -
                      </button>
                      <input
                        id="party-size"
                        type="number"
                        min={1}
                        max={12}
                        value={travelers}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isNaN(val)) {
                            onTravelersChange(Math.min(12, Math.max(1, val)));
                          }
                        }}
                        className="flex-1 min-h-[44px] text-center font-mono text-sm font-bold text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] tabular-nums focus:outline-none focus:border-[#164E36]"
                      />
                      <button
                        type="button"
                        aria-label="Increase travelers"
                        onClick={() => onTravelersChange((n) => Math.min(12, n + 1))}
                        className="w-11 h-11 flex items-center justify-center border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] font-mono text-base font-bold text-[#1B2B20] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Window seats on LATAM Brasil, Xochimilco trajinera requests, or Yucatan cenote snorkel sizes..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#425246]">
                    Instant itinerary draft · Zero upfront deposit
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto text-center px-6 py-3 min-h-[44px] font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
                  >
                    Request Itinerary
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 bg-[#1B2B20] text-[#F8F5EE] border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8 min-w-0">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/20">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-[0.14em]">
                  Boarding &amp; Stay Summary
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F8F5EE] mt-1">
                  {activePackage && activeMexico
                    ? 'Brazil & Mexico Grand Tour'
                    : activeMexico
                    ? isYucatanWing
                      ? 'Yucatan Mayan Expedition'
                      : 'Pure Mexico Tour'
                    : 'Duckburg to Rio'}
                </h3>
              </div>
              <Plane className="w-6 h-6 text-[#DDAA33] shrink-0" aria-hidden="true" />
            </div>

            <div className="py-6 space-y-4 border-b border-white/20 text-sm">
              {activePackage ? (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#D7E6DB] shrink-0">Brazil Route</span>
                    <span className="font-mono text-[#F8F5EE] tabular-nums text-right min-w-0 break-words">
                      {activePackage.route}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                      <Building2 className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                      1940s Rio Hotel
                    </span>
                    <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                      {activeHotel.name} ({hotelNights}N)
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#D7E6DB] shrink-0">Brazil Leg</span>
                  <span className="font-mono text-[#DDAA33] text-right min-w-0">
                    Skipped (Pure Mexico)
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between gap-3">
                <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                  <Compass className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                  Mexico Wing
                </span>
                <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                  {activeMexico
                    ? `${activeMexico.wingLabel} · ${activeMexico.title}`
                    : 'Not selected'}
                </span>
              </div>

              {activeMexico && activeMexicoFlight && (
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                    <Plane className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                    Mexico Flight
                  </span>
                  <span className="text-[#F8F5EE] font-medium text-right tabular-nums min-w-0 break-words">
                    DBK &rarr; {activeMexicoFlight.airportCode} · {activeMexicoFlight.flightCode} ({activeMexicoCabin.shortLabel})
                  </span>
                </div>
              )}

              {activeMexico && (
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                    {isYucatanWing ? (
                      <Trees className="w-4 h-4 text-[#9FE2B4]" aria-hidden="true" />
                    ) : (
                      <Building2 className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                    )}
                    {isYucatanWing ? 'Yucatan Jungle Stay' : 'CDMX 1940s Hotel'}
                  </span>
                  <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                    {isYucatanWing
                      ? `${activeYucatanLodge.name} (${yucatanNights}N)`
                      : `${activeMexicoHotel.name} (${mexicoHotelNights}N · ${activeMexicoPayment.shortLabel})`}
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between gap-3">
                <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                  <CreditCard className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                  Billing Tier
                </span>
                <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                  {activeMexico || isDiscountTier
                    ? `${activeDuckburgProfile.shortLabel} (${
                        activeDuckburgProfile.zeMarkupRate > 0 ? '+' : ''
                      }${Math.round(activeDuckburgProfile.zeMarkupRate * 100)}% ${
                        isDiscountTier ? 'rate' : 'Ze tier'
                      })`
                    : activePayment.shortLabel}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                  <Calendar className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                  Total Duration
                </span>
                <span className="font-mono text-[#F8F5EE] tabular-nums shrink-0">
                  {(activePackage ? activePackage.durationDays : 0) +
                    (activeMexico ? activeMexico.durationDays : 0)}{' '}
                  Days
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                  <Users className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                  Party Size
                </span>
                <span className="font-mono text-[#F8F5EE] tabular-nums shrink-0">
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
            </div>

            <div className="pt-6 space-y-2.5">
              {activePackage && (
                <>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                    <span className="min-w-0">Brazil package ({travelers}x)</span>
                    <span className="font-mono tabular-nums shrink-0">{formatMoney(packageSubtotal)}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                    <span className="min-w-0">Rio hotel &amp; Ze&rsquo;s laid-back fee</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {formatMoney(hotelSubtotal + zeFee + paymentAdjustment)}
                    </span>
                  </div>
                  {brazilRateDiscount < 0 && (
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                      <span className="min-w-0">
                        {activeDuckburgProfile.shortLabel} Brazil discount (
                        {Math.round(activeDuckburgProfile.zeMarkupRate * 100)}%)
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {formatMoney(brazilRateDiscount)}
                      </span>
                    </div>
                  )}
                </>
              )}

              {activeMexico && (
                <>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                    <span className="min-w-0">Mexico leg ({travelers}x)</span>
                    <span className="font-mono tabular-nums shrink-0">{formatMoney(mexicoSubtotal)}</span>
                  </div>

                  {isYucatanWing ? (
                    <>
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                        <span className="min-w-0">
                          {activeYucatanLodge.name} ({yucatanNights}N)
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          {formatMoney(yucatanStaySubtotal)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                        <span className="min-w-0">
                          Yucatan activities ({activeYucatanActivities.length}x · {travelers} guests)
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          +{formatMoney(yucatanActivitiesSubtotal)}
                        </span>
                      </div>
                    </>
                  ) : (
                    mexicoCdmxHotelBill && (
                      <>
                        <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                          <span className="min-w-0">CDMX hotel room ({mexicoHotelNights}N)</span>
                          <span className="font-mono tabular-nums shrink-0">
                            {formatMoney(mexicoCdmxHotelSubtotal)}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                          <span className="min-w-0">CDMX lodging taxes (16% IVA + 3.5% ISH)</span>
                          <span className="font-mono tabular-nums shrink-0">
                            +{formatMoney(mexicoCdmxHotelBill.ivaTax + mexicoCdmxHotelBill.ishLodgingTax)}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                          <span className="min-w-0">
                            {activeMexicoPayment.shortLabel} customs &amp; FX
                            {activeDuckburgProfile.birdTariffsWaived ? ' (stamp waived)' : ''}
                          </span>
                          <span className="font-mono tabular-nums shrink-0">
                            +
                            {formatMoney(
                              mexicoCdmxHotelBill.paymentProcessingFee +
                                mexicoCdmxHotelBill.paymentCustomsDuty +
                                mexicoCdmxHotelBill.paymentCustomsFixed
                            )}
                          </span>
                        </div>
                        <div
                          className={`flex items-baseline justify-between gap-3 text-xs ${
                            mexicoCdmxHotelBill.characterCustomsFee === 0
                              ? 'text-[#9FE2B4]'
                              : 'text-[#DDAA33]'
                          }`}
                        >
                          <span className="min-w-0">
                            Character customs ({activeDuckburgProfile.shortLabel} · {travelers}x)
                          </span>
                          <span className="font-mono tabular-nums shrink-0">
                            {mexicoCdmxHotelBill.characterCustomsFee === 0
                              ? `${formatMoney(0)} (Waived)`
                              : `+${formatMoney(mexicoCdmxHotelBill.characterCustomsFee)}`}
                          </span>
                        </div>
                      </>
                    )
                  )}

                  {activeMexicoFlight && (
                    <>
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                        <span className="min-w-0">
                          Airfare DBK &rarr; {activeMexicoFlight.airportCode} ({activeMexicoCabin.shortLabel} · {travelers}x)
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          {formatMoney(mexicoFlightBaseSubtotal + mexicoFlightBagSubtotal)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                        <span className="min-w-0">
                          DBK departure + {activeMexicoFlight.airportCode} TUA &amp; fuel fees ({travelers}x)
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          +{formatMoney(mexicoFlightTaxesSubtotal)}
                        </span>
                      </div>
                    </>
                  )}

                  {activeDuckburgProfile.birdTariffsWaived ? (
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                      <span className="min-w-0">
                        Ze bird tariffs (waived for {activeDuckburgProfile.shortLabel})
                      </span>
                      <span className="font-mono tabular-nums shrink-0">{formatMoney(0)}</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                      <span className="min-w-0">
                        Ze avian &amp; {activeDuckburgProfile.shortLabel} fees ({activeBirdFees.length} bird tariffs)
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        +{formatMoney(birdFeeSubtotal + guestExclusiveSubtotal)}
                      </span>
                    </div>
                  )}

                  {mexicoCombinedMultiplierAmount < 0 ? (
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                      <span className="min-w-0">
                        {activeDuckburgProfile.shortLabel} Mexico, hotel &amp; airfare discount (
                        {Math.round(activeDuckburgProfile.zeMarkupRate * 100)}%)
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {formatMoney(mexicoCombinedMultiplierAmount)}
                      </span>
                    </div>
                  ) : (
                    mexicoCombinedMultiplierAmount > 0 && (
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                        <span className="min-w-0">
                          Ze {Math.round(activeDuckburgProfile.zeMarkupRate * 100)}%{' '}
                          {activeDuckburgProfile.shortLabel} Mexico, hotel &amp; flight gouge
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          +{formatMoney(mexicoCombinedMultiplierAmount)}
                        </span>
                      </div>
                    )
                  )}
                </>
              )}

              <div className="pt-4 border-t border-white/20 flex flex-wrap items-baseline justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#F8F5EE]">
                  Combined Estimate
                </span>
                <span className="font-mono text-3xl font-bold text-[#DDAA33] tabular-nums">
                  {formatMoney(totalEstimate)}
                </span>
              </div>
              <p className="pt-1 text-xs text-[#D7E6DB] leading-relaxed">
                Includes hotel transfers, Copacabana orientation, and Three Caballeros concierge support across Brazil &amp; Mexico.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
