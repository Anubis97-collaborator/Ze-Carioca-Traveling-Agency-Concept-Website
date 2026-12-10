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
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_DESTINATIONS,
  MEXICO_HOTELS_1940S,
  MEXICO_PAYMENT_METHODS,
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
  mexicoStayName: string | null;
  mexicoStayNights: number;
  isYucatanWing: boolean;
  yucatanActivitiesCount: number;
  mexicoPaymentLabel: string;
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

  const mexicoCdmxHotelSubtotal =
    activeMexico && !isYucatanWing
      ? convertUsd(activeMexicoHotel.nightlyUsd) * mexicoHotelNights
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
  const totalMexicoAdjustment =
    birdFeeSubtotal + guestExclusiveSubtotal + zeGuestMultiplierAmount;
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
      mexicoStayName: activeMexico
        ? isYucatanWing
          ? activeYucatanLodge.name
          : activeMexicoHotel.name
        : null,
      mexicoStayNights: isYucatanWing ? yucatanNights : mexicoHotelNights,
      isYucatanWing: Boolean(isYucatanWing),
      yucatanActivitiesCount: isYucatanWing ? activeYucatanActivities.length : 0,
      mexicoPaymentLabel: activeMexicoPayment.shortLabel,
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
      receipt.mexicoStayName
        ? `Mexico Stay: ${receipt.mexicoStayName} (${receipt.mexicoStayNights} nights)`
        : 'Mexico Stay: None',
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
      className="py-20 border-t border-[#E2E7E1] bg-[#F2F4F1]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#0E6F4E] mb-2">
            07. Reservations &amp; Departures
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
            Reserve your Three Caballeros itinerary
          </h2>
          <p className="mt-3 text-base text-[#4B5B53] leading-relaxed">
            Pick a Brazil escape, add any of the 3 Mexico wings, and choose your traveler pricing tier—from Daisy Duck&rsquo;s ladies&rsquo; rate, Huey, Dewey &amp; Louie&rsquo;s youth fare, Goofy &amp; Max or Mickey&rsquo;s family bundles, to Donald &amp; Scrooge&rsquo;s classic Duckburg tab.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E2E7E1] rounded-xl p-6 md:p-8">
            {receipt ? (
              <div className="py-4">
                <div className="flex items-start gap-3.5 pb-6 border-b border-[#E2E7E1]">
                  <CheckCircle2
                    className="w-7 h-7 text-[#0E6F4E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs font-medium text-[#0E6F4E] mb-1">
                      Inquiry Confirmed · Reference {receipt.reference}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#13221C]">
                      Bem-vindo &amp; Bienvenidos, {receipt.travelerName}!
                    </h3>
                    <p className="mt-2 text-sm text-[#4B5B53]">
                      Ze Carioca and Panchito have prepared your provisional passenger manifest and itinerary summary for{' '}
                      <span className="font-medium text-[#13221C]">{receipt.email}</span>.
                    </p>
                  </div>
                </div>

                <dl className="grid sm:grid-cols-2 gap-4 py-6 border-b border-[#E2E7E1] text-sm">
                  <div>
                    <dt className="text-xs text-[#4B5B53]">Brazil Package</dt>
                    <dd className="mt-1 font-medium text-[#13221C]">{receipt.packageTitle}</dd>
                  </div>
                  {receipt.hotelName && (
                    <div>
                      <dt className="text-xs text-[#4B5B53]">1940s Rio Hotel</dt>
                      <dd className="mt-1 font-medium text-[#13221C]">
                        {receipt.hotelName} ({receipt.hotelNights} nights)
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs text-[#4B5B53]">Mexico Wing &amp; Route</dt>
                    <dd className="mt-1 font-medium text-[#13221C]">
                      {receipt.mexicoLegTitle
                        ? `${receipt.mexicoWingLabel} · ${receipt.mexicoLegTitle}`
                        : 'Brazil Only'}
                    </dd>
                  </div>
                  {receipt.mexicoStayName && (
                    <div>
                      <dt className="text-xs text-[#4B5B53]">
                        {receipt.isYucatanWing
                          ? 'Yucatan Jungle Hotel / Lodge'
                          : '1940s CDMX Hotel (0% Jose Fee)'}
                      </dt>
                      <dd className="mt-1 font-medium text-[#13221C]">
                        {receipt.mexicoStayName} ({receipt.mexicoStayNights} nights
                        {receipt.isYucatanWing
                          ? ` · ${receipt.yucatanActivitiesCount} activities`
                          : ` · ${receipt.mexicoPaymentLabel}`}
                        )
                      </dd>
                    </div>
                  )}
                  {receipt.rateAdjustmentFormatted && (
                    <div>
                      <dt className="text-xs text-[#4B5B53]">
                        {receipt.rateAdjustmentAmount < 0
                          ? `Courtesy / Family Savings (${receipt.duckburgGuestName} · ${Math.round(
                              receipt.zeMultiplierRate * 100
                            )}%)`
                          : `Ze’s Duckburg Billing (${receipt.duckburgGuestName} · +${Math.round(
                              receipt.zeMultiplierRate * 100
                            )}%)`}
                      </dt>
                      <dd
                        className={`mt-1 font-mono font-semibold tabular-nums ${
                          receipt.rateAdjustmentAmount < 0
                            ? 'text-[#0E6F4E]'
                            : 'text-[#136930]'
                        }`}
                      >
                        {receipt.rateAdjustmentAmount < 0 ? '-' : '+'}
                        {receipt.rateAdjustmentFormatted}
                      </dd>
                    </div>
                  )}
                  {receipt.paymentLabel && (
                    <div>
                      <dt className="text-xs text-[#4B5B53]">Brazil Payment Preference</dt>
                      <dd className="mt-1 font-medium text-[#13221C]">{receipt.paymentLabel}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs text-[#4B5B53]">Departure Date</dt>
                    <dd className="mt-1 font-mono font-medium text-[#13221C] tabular-nums">
                      {receipt.departureDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4B5B53]">Combined Estimate ({receipt.travelers}x)</dt>
                    <dd className="mt-1 font-mono font-semibold text-[#0E6F4E] tabular-nums">
                      {receipt.totalFormatted}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs italic text-[#4B5B53]">
                    *Return tickets to Duckburg remain subject to Samba and Posada duration.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {isDriveConnected ? (
                      <button
                        type="button"
                        disabled={isSavingReceipt}
                        onClick={handleSaveConfirmedReceipt}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#13221C] bg-[#F2F4F1] hover:bg-[#E2E7E1] disabled:opacity-60 border border-[#D4DCD5] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <HardDriveUpload className="w-4 h-4 text-[#0E6F4E]" aria-hidden="true" />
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
                      className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0E6F4E] hover:bg-[#0A593E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E]"
                    >
                      Modify Inquiry
                    </button>
                  </div>
                </div>
                {receiptDriveMessage && (
                  <p className="mt-3 text-xs font-medium text-[#0E6F4E]">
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
                      className="block text-sm font-medium text-[#13221C] mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="traveler-email"
                      className="block text-sm font-medium text-[#13221C] mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="package-select"
                      className="block text-sm font-medium text-[#13221C] mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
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
                      className="block text-sm font-medium text-[#13221C] mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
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
                  <p role="alert" className="text-xs font-medium text-[#B42318]">
                    {errors.route}
                  </p>
                )}

                {activePackage && (
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="hotel-select"
                        className="block text-sm font-medium text-[#13221C] mb-1.5"
                      >
                        1940s Rio Hotel ({hotelNights} nights)
                      </label>
                      <select
                        id="hotel-select"
                        value={activeHotel.id}
                        onChange={(e) => onSelectHotel(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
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
                        className="block text-sm font-medium text-[#13221C] mb-1.5"
                      >
                        Rio Hotel Payment (Ze Rules)
                      </label>
                      <select
                        id="payment-select"
                        value={activePayment.id}
                        onChange={(e) => onSelectPaymentMethod(e.target.value as PaymentMethodId)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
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
                    className="block text-sm font-medium text-[#13221C] mb-1.5"
                  >
                    Traveler Pricing Tier (Women · Children · Family Bundles · Duckburg)
                  </label>
                  <select
                    id="duckburg-guest-select"
                    value={activeDuckburgProfile.id}
                    onChange={(e) =>
                      onSelectDuckburgGuest(e.target.value as DuckburgGuestId)
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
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
                  <p className="mt-1.5 text-xs text-[#4B5B53]">
                    <span
                      className={`font-medium ${
                        isDiscountTier ? 'text-[#0E6F4E]' : 'text-[#13221C]'
                      }`}
                    >
                      {activeDuckburgProfile.zeMarkupLabel}
                    </span>{' '}
                    · Party: {activeDuckburgProfile.partyComposition}
                  </p>
                </div>

                {activeMexico && (
                  <div className="space-y-5 pt-4 border-t border-[#E2E7E1]">
                    {isYucatanWing ? (
                      <div>
                        <label
                          htmlFor="yucatan-lodge-select"
                          className="block text-sm font-medium text-[#13221C] mb-1.5"
                        >
                          Yucatan Jungle Hotel / Rest House ({yucatanNights} nights)
                        </label>
                        <select
                          id="yucatan-lodge-select"
                          value={activeYucatanLodge.id}
                          onChange={(e) => onSelectYucatanLodge(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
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
                            className="block text-sm font-medium text-[#13221C] mb-1.5"
                          >
                            1940s CDMX Hotel ({mexicoHotelNights} nights · 0% fee)
                          </label>
                          <select
                            id="mexico-hotel-select"
                            value={activeMexicoHotel.id}
                            onChange={(e) => onSelectMexicoHotel(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#A63A24] focus:ring-2 focus:ring-[#A63A24]/20"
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
                            className="block text-sm font-medium text-[#13221C] mb-1.5"
                          >
                            Mexico Front-Desk Settlement (0% Jose Fee)
                          </label>
                          <select
                            id="mexico-payment-select"
                            value={activeMexicoPayment.id}
                            onChange={(e) =>
                              onSelectMexicoPaymentMethod(e.target.value as MexicoPaymentMethodId)
                            }
                            className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#A63A24] focus:ring-2 focus:ring-[#A63A24]/20"
                          >
                            {MEXICO_PAYMENT_METHODS.map((method) => (
                              <option key={method.id} value={method.id}>
                                {method.shortLabel} (0% standard fee)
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
                      className="block text-sm font-medium text-[#13221C] mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2 font-mono text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="party-size"
                      className="block text-sm font-medium text-[#13221C] mb-1.5"
                    >
                      Travelers
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease travelers"
                        onClick={() => onTravelersChange((n) => Math.max(1, n - 1))}
                        className="w-11 h-11 flex items-center justify-center border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] rounded-lg text-base font-semibold text-[#13221C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E]"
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
                        className="flex-1 min-h-[44px] text-center font-mono text-sm font-medium text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg tabular-nums focus:outline-none focus:border-[#0E6F4E]"
                      />
                      <button
                        type="button"
                        aria-label="Increase travelers"
                        onClick={() => onTravelersChange((n) => Math.min(12, n + 1))}
                        className="w-11 h-11 flex items-center justify-center border border-[#D4DCD5] bg-[#FAF9F6] hover:bg-[#E9EEEA] rounded-lg text-base font-semibold text-[#13221C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-[#13221C] mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Window seats on LATAM Brasil, Xochimilco trajinera requests, or Yucatan cenote snorkel sizes..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#4B5B53]">
                    Instant itinerary draft · Zero upfront deposit
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0E6F4E] hover:bg-[#0A593E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E]"
                  >
                    Request Itinerary
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 bg-[#13221C] text-[#FAF9F6] rounded-xl p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
              <div>
                <p className="font-mono text-xs text-[#D99B16] uppercase tracking-wider">
                  Boarding &amp; Stay Summary
                </p>
                <h3 className="font-display text-2xl font-semibold mt-1">
                  {activePackage && activeMexico
                    ? 'Brazil & Mexico Grand Tour'
                    : activeMexico
                    ? isYucatanWing
                      ? 'Yucatan Mayan Expedition'
                      : 'Pure Mexico Tour'
                    : 'Duckburg to Rio'}
                </h3>
              </div>
              <Plane className="w-6 h-6 text-[#D99B16] shrink-0" aria-hidden="true" />
            </div>

            <div className="py-6 space-y-4 border-b border-white/15 text-sm">
              {activePackage ? (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/70">Brazil Route</span>
                    <span className="font-mono text-white tabular-nums text-right">
                      {activePackage.route}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/70 inline-flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-white/60" aria-hidden="true" />
                      1940s Rio Hotel
                    </span>
                    <span className="text-white font-medium text-right">
                      {activeHotel.name} ({hotelNights}N)
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/70">Brazil Leg</span>
                  <span className="font-mono text-[#FFE066] text-right">
                    Skipped (Pure Mexico)
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                <span className="text-white/70 inline-flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-white/60" aria-hidden="true" />
                  Mexico Wing
                </span>
                <span className="text-white font-medium text-right">
                  {activeMexico
                    ? `${activeMexico.wingLabel} · ${activeMexico.title}`
                    : 'Not selected'}
                </span>
              </div>

              {activeMexico && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/70 inline-flex items-center gap-1.5">
                    {isYucatanWing ? (
                      <Trees className="w-4 h-4 text-[#6CE095]" aria-hidden="true" />
                    ) : (
                      <Building2 className="w-4 h-4 text-white/60" aria-hidden="true" />
                    )}
                    {isYucatanWing ? 'Yucatan Jungle Stay' : 'CDMX 1940s Hotel'}
                  </span>
                  <span className="text-white font-medium text-right">
                    {isYucatanWing
                      ? `${activeYucatanLodge.name} (${yucatanNights}N)`
                      : `${activeMexicoHotel.name} (${mexicoHotelNights}N · 0% fee)`}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                <span className="text-white/70 inline-flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-white/60" aria-hidden="true" />
                  Billing Tier
                </span>
                <span className="text-white font-medium text-right">
                  {activeMexico || isDiscountTier
                    ? `${activeDuckburgProfile.shortLabel} (${
                        activeDuckburgProfile.zeMarkupRate > 0 ? '+' : ''
                      }${Math.round(activeDuckburgProfile.zeMarkupRate * 100)}% ${
                        isDiscountTier ? 'rate' : 'Ze tier'
                      })`
                    : activePayment.shortLabel}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-white/70 inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-white/60" aria-hidden="true" />
                  Total Duration
                </span>
                <span className="font-mono text-white tabular-nums">
                  {(activePackage ? activePackage.durationDays : 0) +
                    (activeMexico ? activeMexico.durationDays : 0)}{' '}
                  Days
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/70 inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-white/60" aria-hidden="true" />
                  Party Size
                </span>
                <span className="font-mono text-white tabular-nums">
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
            </div>

            <div className="pt-6 space-y-2.5">
              {activePackage && (
                <>
                  <div className="flex items-baseline justify-between gap-4 text-xs text-white/70">
                    <span>Brazil package ({travelers}x)</span>
                    <span className="font-mono tabular-nums">{formatMoney(packageSubtotal)}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 text-xs text-white/70">
                    <span>Rio hotel &amp; Ze&rsquo;s laid-back fee</span>
                    <span className="font-mono tabular-nums">
                      {formatMoney(hotelSubtotal + zeFee + paymentAdjustment)}
                    </span>
                  </div>
                  {brazilRateDiscount < 0 && (
                    <div className="flex items-baseline justify-between gap-4 text-xs text-[#6CE095]">
                      <span>
                        {activeDuckburgProfile.shortLabel} Brazil discount (
                        {Math.round(activeDuckburgProfile.zeMarkupRate * 100)}%)
                      </span>
                      <span className="font-mono tabular-nums">
                        {formatMoney(brazilRateDiscount)}
                      </span>
                    </div>
                  )}
                </>
              )}

              {activeMexico && (
                <>
                  <div className="flex items-baseline justify-between gap-4 text-xs text-[#FFE066]">
                    <span>Mexico leg ({travelers}x)</span>
                    <span className="font-mono tabular-nums">{formatMoney(mexicoSubtotal)}</span>
                  </div>

                  {isYucatanWing ? (
                    <>
                      <div className="flex items-baseline justify-between gap-4 text-xs text-[#6CE095]">
                        <span>
                          {activeYucatanLodge.name} ({yucatanNights}N)
                        </span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(yucatanStaySubtotal)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 text-xs text-[#6CE095]">
                        <span>
                          Yucatan activities ({activeYucatanActivities.length}x · {travelers} guests)
                        </span>
                        <span className="font-mono tabular-nums">
                          +{formatMoney(yucatanActivitiesSubtotal)}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4 text-xs text-[#6CE095]">
                      <span>CDMX hotel ({mexicoHotelNights}N · 0% Jose markup)</span>
                      <span className="font-mono tabular-nums">
                        {formatMoney(mexicoCdmxHotelSubtotal)}
                      </span>
                    </div>
                  )}

                  {activeDuckburgProfile.birdTariffsWaived ? (
                    <div className="flex items-baseline justify-between gap-4 text-xs text-[#6CE095]">
                      <span>
                        Ze bird tariffs (waived for {activeDuckburgProfile.shortLabel})
                      </span>
                      <span className="font-mono tabular-nums">{formatMoney(0)}</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4 text-xs text-[#FFD43B]">
                      <span>
                        Ze avian &amp; {activeDuckburgProfile.shortLabel} fees ({activeBirdFees.length} bird tariffs)
                      </span>
                      <span className="font-mono tabular-nums">
                        +{formatMoney(birdFeeSubtotal + guestExclusiveSubtotal)}
                      </span>
                    </div>
                  )}

                  {zeGuestMultiplierAmount < 0 ? (
                    <div className="flex items-baseline justify-between gap-4 text-xs text-[#6CE095]">
                      <span>
                        {activeDuckburgProfile.shortLabel} Mexico discount (
                        {Math.round(activeDuckburgProfile.zeMarkupRate * 100)}%)
                      </span>
                      <span className="font-mono tabular-nums">
                        {formatMoney(zeGuestMultiplierAmount)}
                      </span>
                    </div>
                  ) : (
                    zeGuestMultiplierAmount > 0 && (
                      <div className="flex items-baseline justify-between gap-4 text-xs text-[#FFD43B]">
                        <span>
                          Ze {Math.round(activeDuckburgProfile.zeMarkupRate * 100)}%{' '}
                          {activeDuckburgProfile.shortLabel} gouge
                        </span>
                        <span className="font-mono tabular-nums">
                          +{formatMoney(zeGuestMultiplierAmount)}
                        </span>
                      </div>
                    )
                  )}
                </>
              )}

              <div className="pt-3 border-t border-white/15 flex items-baseline justify-between gap-4">
                <span className="text-sm text-white/85">Combined Estimate</span>
                <span className="font-mono text-3xl font-semibold text-white tabular-nums">
                  {formatMoney(totalEstimate)}
                </span>
              </div>
              <p className="pt-1 text-xs text-white/65 leading-relaxed">
                Includes hotel transfers, Copacabana orientation, and Three Caballeros concierge support across Brazil &amp; Mexico.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
