import { FormEvent, RefObject, useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  CreditCard,
  Landmark,
  MapPin,
  Minus,
  Plane,
  Plus,
  RotateCcw,
  Sparkles,
  TrainFront,
  Trees,
  Users,
} from 'lucide-react';
import {
  calculateMixedPartySummary,
  EMPTY_PARTY_COUNTS,
  MEXICO_AIRLINE_ROUTES,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_CABIN_CLASSES,
  MEXICO_CHECKED_BAG_FEE,
  MEXICO_DESTINATIONS,
  MEXICO_HOTELS_1940S,
  MEXICO_PAYMENT_METHODS,
  MexicoCabinId,
  MexicoDestination,
  MexicoFlightId,
  MexicoPaymentMethodId,
  MixedPartyCounts,
  PARTY_CHARACTER_RULES,
  PARTY_PRESETS,
  PartyCharacterId,
  PAYMENT_METHODS,
  PaymentMethodId,
  RIO_HOTELS_1940S,
  RIO_PACKAGES,
  RioPackage,
  RioTourGuideId,
  ROCHA_VAZ_BUSINESSES,
  ROCHA_VAZ_IMAGES,
  RochaVazBusinessId,
  TOUR_GUIDE_OPTIONS,
  VILA_XURUPITA_CREW,
  YUCATAN_ACTIVITIES,
  YUCATAN_LODGES,
} from '../data/travelData';
import {
  BoardingPassTicket,
  PrintableBoardingReceipt,
  TripScheduleStep,
} from './BoardingPassTicket';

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
  selectedTourGuide: RioTourGuideId;
  onSelectTourGuide: (id: RioTourGuideId) => void;
  selectedRochaVazBusinessId: RochaVazBusinessId | 'none';
  onSelectRochaVazBusiness: (id: RochaVazBusinessId | 'none') => void;
  partyCounts: MixedPartyCounts;
  onPartyCountsChange: (next: MixedPartyCounts) => void;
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
  currency: 'USD' | 'BRL';
  nameInputRef: RefObject<HTMLInputElement | null>;
  isDriveConnected?: boolean;
  isDriveSigningIn?: boolean;
  onDriveSignIn?: () => void;
  onSaveReceiptToDrive?: (fileName: string, content: string) => Promise<void>;
}

function addDaysIso(isoDate: string, days: number): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days));
  return date.toISOString().slice(0, 10);
}

function buildTripSchedule(params: {
  activePackage: RioPackage | null;
  hotelName: string;
  hotelNights: number;
  tourGuideNote: string;
  activeMexico: MexicoDestination | null;
  isYucatanWing: boolean;
  mexicoFlightLabel: string | null;
  mexicoFlightAirport: string | null;
  mexicoStayName: string;
  mexicoStayNights: number;
  yucatanActivitiesCount: number;
}): { steps: TripScheduleStep[]; totalDays: number } {
  const {
    activePackage,
    hotelName,
    hotelNights,
    tourGuideNote,
    activeMexico,
    isYucatanWing,
    mexicoFlightLabel,
    mexicoFlightAirport,
    mexicoStayName,
    mexicoStayNights,
    yucatanActivitiesCount,
  } = params;

  const steps: TripScheduleStep[] = [];
  let cursorDay = 1;

  if (activePackage) {
    steps.push({
      id: 'dep-brazil',
      dayRange: `Day ${cursorDay}`,
      region: 'departure',
      location: 'Duckburg (DBK) -> Rio (GIG)',
      title: 'LATAM Brasil Charter Departure & Copacabana Check-In',
      detail: `Window-seat coastal approach into Galeao; private transfer to ${hotelName}.`,
      transportMode: 'LATAM Brasil Air Charter',
    });

    const brazilEndDay = cursorDay + activePackage.durationDays - 1;
    const isBahiaRail = activePackage.category === 'bahia';
    const isAmazon = activePackage.category === 'amazon';
    const isVilaXurupita = activePackage.id === 'vila-xurupita-crew';

    steps.push({
      id: 'brazil-main',
      dayRange:
        brazilEndDay > cursorDay
          ? `Days ${cursorDay + 1}–${brazilEndDay}`
          : `Day ${cursorDay}`,
      region: 'brazil',
      location: isBahiaRail
        ? 'Rio -> Salvador da Bahia'
        : isAmazon
          ? 'Rio -> Manaus & Rio Negro'
          : isVilaXurupita
            ? 'Copacabana & Vila Xurupita Hillside'
            : 'Copacabana, Lapa & Tijuca',
      title: activePackage.title,
      detail: `${
        isBahiaRail
          ? `1944 vintage coastal rail journey + Pelourinho samba-de-roda (${hotelNights}N Rio stay base).`
          : isAmazon
            ? `Primary Amazon riverboat expedition & nocturnal canopy listening (${hotelNights}N Rio stay base).`
            : isVilaXurupita
              ? `Unidos de Vila Xurupita samba percussion with Pedrao, Vila Xurupita F.C. matchday with Nestor & ${hotelNights}N Rio stay.`
              : `${hotelNights} nights at ${hotelName} with Sugarloaf sunrise & Aquarela Samba evenings.`
      } ${tourGuideNote}`,
      transportMode: isBahiaRail
        ? '1944 Heritage Passenger Rail'
        : isAmazon
          ? 'Amazon Expedition Riverboat'
          : isVilaXurupita
            ? 'Neighborhood Samba Van & Rail'
            : 'Boardwalk & Tram',
    });

    cursorDay = brazilEndDay + 1;
  }

  if (activeMexico) {
    steps.push({
      id: 'mexico-transit',
      dayRange: `Day ${cursorDay}`,
      region: activePackage ? 'transit' : 'departure',
      location: activePackage
        ? `Rio (GIG) -> ${mexicoFlightAirport || 'Mexico'}`
        : `Duckburg (DBK) -> ${mexicoFlightAirport || 'Mexico'}`,
      title: mexicoFlightLabel
        ? `Boarding ${mexicoFlightLabel}`
        : 'Arrival & Panchito Pistoles Welcome Reception',
      detail: mexicoFlightLabel
        ? `Customs stamp & check-in at ${mexicoStayName} (${mexicoStayNights} nights reserved).`
        : `Land-only rendezvous with Panchito at ${mexicoStayName} (${mexicoStayNights} nights reserved).`,
      transportMode: mexicoFlightLabel ? 'Mexican Charter Flight' : 'Direct Ground Transfer',
    });

    const mexicoEndDay = cursorDay + activeMexico.durationDays - 1;
    steps.push({
      id: 'mexico-main',
      dayRange:
        mexicoEndDay > cursorDay
          ? `Days ${cursorDay + 1}–${mexicoEndDay}`
          : `Day ${cursorDay}`,
      region: 'mexico',
      location: `${activeMexico.wingLabel} · ${activeMexico.region}`,
      title: activeMexico.title,
      detail: isYucatanWing
        ? `${mexicoStayNights} nights at ${mexicoStayName} + ${yucatanActivitiesCount} cenote & ruin excursion(s).`
        : `${mexicoStayNights} nights at ${mexicoStayName} with Posada serenade & plaza tours.`,
      transportMode: isYucatanWing ? 'Jungle Coach & Cenote Skiff' : 'Caballeros Flying Serape & Rail',
    });

    cursorDay = mexicoEndDay + 1;
  }

  const finalReturnDay = Math.max(1, cursorDay);
  steps.push({
    id: 'return-duckburg',
    dayRange: `Day ${finalReturnDay}`,
    region: 'return',
    location: `${activeMexico ? mexicoFlightAirport || 'MEX' : 'Rio (GIG)'} -> Duckburg (DBK)`,
    title: 'Return Flight to Duckburg Charter Gate',
    detail: 'Farewell guitar serenade from Ze & Panchito (*subject to Samba & Posada encore).',
    transportMode: 'Return Charter Air',
  });

  const totalDays =
    (activePackage ? activePackage.durationDays : 0) +
    (activeMexico ? activeMexico.durationDays : 0);

  return { steps, totalDays };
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
  selectedTourGuide,
  onSelectTourGuide,
  selectedRochaVazBusinessId,
  onSelectRochaVazBusiness,
  partyCounts,
  onPartyCountsChange,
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
  const [asideTab, setAsideTab] = useState<'ledger' | 'timeline'>('ledger');
  const [showPartyMatrix, setShowPartyMatrix] = useState(true);
  const [isSavingReceipt, setIsSavingReceipt] = useState(false);
  const [receiptDriveMessage, setReceiptDriveMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    date?: string;
    route?: string;
  }>({});
  const [receipt, setReceipt] = useState<PrintableBoardingReceipt | null>(null);

  const convertUsd = (usd: number) => (currency === 'USD' ? usd : Math.round(usd * 5.62));

  const activePackage: RioPackage | null =
    selectedPackageId === ''
      ? null
      : RIO_PACKAGES.find((pkg) => pkg.id === selectedPackageId) || RIO_PACKAGES[0];
  const activeHotel =
    RIO_HOTELS_1940S.find((h) => h.id === selectedHotelId) || RIO_HOTELS_1940S[0];
  const activePayment =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) || PAYMENT_METHODS[0];
  const activeTourGuide =
    TOUR_GUIDE_OPTIONS.find((g) => g.id === selectedTourGuide) || TOUR_GUIDE_OPTIONS[3];
  const activeRochaVazBusiness =
    selectedRochaVazBusinessId === 'none'
      ? null
      : ROCHA_VAZ_BUSINESSES.find((b) => b.id === selectedRochaVazBusinessId) || null;
  const rochaVazAddon = activeRochaVazBusiness
    ? convertUsd(activeRochaVazBusiness.addonUsd)
    : 0;

  const activeMexico =
    MEXICO_DESTINATIONS.find((dest) => dest.id === selectedMexicoId) || null;
  const isYucatanWing = activeMexico?.category === 'yucatan-mayan';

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

  // Rio base unit calculations
  const packageUnit = activePackage
    ? currency === 'USD'
      ? activePackage.priceUsd
      : activePackage.priceBrl
    : 0;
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

  // Mexico base unit calculations
  const mexicoUnit = activeMexico ? convertUsd(activeMexico.priceUsd) : 0;
  const yucatanStaySubtotal =
    activeMexico && isYucatanWing
      ? convertUsd(activeYucatanLodge.nightlyUsd) * yucatanNights
      : 0;
  const yucatanActivitiesUnit =
    activeMexico && isYucatanWing
      ? activeYucatanActivities.reduce((sum, act) => sum + convertUsd(act.priceUsd), 0)
      : 0;
  const mexicoFlightBaseUnit =
    activeMexico && activeMexicoFlight
      ? convertUsd(activeMexicoFlight.baseFareUsd + activeMexicoCabin.addonUsd)
      : 0;
  const birdTariffUnit = activeMexico
    ? activeBirdFees.reduce((sum, fee) => sum + convertUsd(fee.feeUsd), 0)
    : 0;
  const cdmxNightlyRate =
    activeMexico && !isYucatanWing ? convertUsd(activeMexicoHotel.nightlyUsd) : 0;

  // Mixed Duckburg Party Summary
  const mixedSummary = useMemo(
    () =>
      calculateMixedPartySummary({
        partyCounts,
        hasBrazilLeg: Boolean(activePackage),
        brazilPackageUnit: packageUnit,
        hasMexicoLeg: Boolean(activeMexico),
        isYucatanWing: Boolean(isYucatanWing),
        mexicoUnit,
        yucatanStaySubtotal,
        yucatanActivitiesUnit,
        mexicoFlightBaseUnit,
        birdTariffUnit,
        cdmxNightlyRate,
        cdmxNights: mexicoHotelNights,
        cdmxPaymentMethod: activeMexicoPayment,
        convertUsd,
      }),
    [
      partyCounts,
      activePackage,
      packageUnit,
      activeMexico,
      isYucatanWing,
      mexicoUnit,
      yucatanStaySubtotal,
      yucatanActivitiesUnit,
      mexicoFlightBaseUnit,
      birdTariffUnit,
      cdmxNightlyRate,
      mexicoHotelNights,
      activeMexicoPayment,
      currency,
    ]
  );

  const effectivePartySize = mixedSummary.totalGuests;
  const packageSubtotal = packageUnit * effectivePartySize;
  const mexicoSubtotal = mexicoUnit * effectivePartySize;
  const yucatanActivitiesSubtotal = yucatanActivitiesUnit * effectivePartySize;

  const mexicoCdmxHotelBill = mixedSummary.cdmxHotelBill;
  const mexicoCdmxHotelSubtotal = mexicoCdmxHotelBill ? mexicoCdmxHotelBill.roomBase : 0;
  const mexicoCdmxTaxesAndCustomsSubtotal = mexicoCdmxHotelBill
    ? mexicoCdmxHotelBill.totalTaxesAndCustoms
    : 0;

  const mexicoFlightBaseSubtotal = mexicoFlightBaseUnit * effectivePartySize;
  const mexicoFlightBagSubtotal =
    activeMexico &&
    activeMexicoFlight &&
    !activeMexicoCabin.includesCheckedBag &&
    includeMexicoCheckedBag
      ? convertUsd(MEXICO_CHECKED_BAG_FEE.usd) * effectivePartySize
      : 0;
  const mexicoFlightTaxesSubtotal =
    activeMexico && activeMexicoFlight
      ? convertUsd(
          activeMexicoFlight.duckburgTaxUsd +
            activeMexicoFlight.tuaAirportFeeUsd +
            activeMexicoFlight.fuelNavigationUsd
        ) * effectivePartySize
      : 0;
  const mexicoFlightTotalBeforeAdjustment =
    mexicoFlightBaseSubtotal + mexicoFlightBagSubtotal + mexicoFlightTaxesSubtotal;

  const totalCombinedAdjustment =
    mixedSummary.brazilRateDiscount + mixedSummary.totalMexicoAdjustment;

  const totalEstimate =
    packageSubtotal +
    hotelSubtotal +
    zeFee +
    paymentAdjustment +
    mixedSummary.brazilRateDiscount +
    mexicoSubtotal +
    yucatanStaySubtotal +
    yucatanActivitiesSubtotal +
    mexicoCdmxHotelSubtotal +
    mexicoCdmxTaxesAndCustomsSubtotal +
    mexicoFlightTotalBeforeAdjustment +
    mixedSummary.totalMexicoAdjustment +
    rochaVazAddon;

  const { steps: scheduleSteps, totalDays } = useMemo(
    () =>
      buildTripSchedule({
        activePackage,
        hotelName: activeHotel.name,
        hotelNights,
        tourGuideNote: activeTourGuide.timelineNote,
        activeMexico,
        isYucatanWing: Boolean(isYucatanWing),
        mexicoFlightLabel: activeMexicoFlight
          ? `${activeMexicoFlight.airlineName} ${activeMexicoFlight.flightCode} (DBK -> ${activeMexicoFlight.airportCode})`
          : null,
        mexicoFlightAirport: activeMexicoFlight ? activeMexicoFlight.airportCode : null,
        mexicoStayName: isYucatanWing ? activeYucatanLodge.name : activeMexicoHotel.name,
        mexicoStayNights: isYucatanWing ? yucatanNights : mexicoHotelNights,
        yucatanActivitiesCount: isYucatanWing ? activeYucatanActivities.length : 0,
      }),
    [
      activePackage,
      activeHotel.name,
      hotelNights,
      activeTourGuide.timelineNote,
      activeMexico,
      isYucatanWing,
      activeMexicoFlight,
      activeYucatanLodge.name,
      activeMexicoHotel.name,
      yucatanNights,
      mexicoHotelNights,
      activeYucatanActivities.length,
    ]
  );

  const formatMoney = (amount: number) => {
    const absAmount = Math.abs(amount);
    const formatted =
      currency === 'USD'
        ? `$${absAmount.toLocaleString('en-US')}`
        : `R$ ${absAmount.toLocaleString('en-US')}`;
    return amount < 0 ? `-${formatted}` : formatted;
  };

  const handleAdjustCharacterCount = (charId: PartyCharacterId, delta: number) => {
    const current = partyCounts[charId] || 0;
    const nextCharCount = Math.max(0, Math.min(12, current + delta));
    const currentTotal = Object.values(partyCounts).reduce((a, b) => a + b, 0);
    const nextTotal = currentTotal - current + nextCharCount;
    if (nextTotal < 1 || nextTotal > 12) return;
    onPartyCountsChange({
      ...partyCounts,
      [charId]: nextCharCount,
    });
  };

  const handleApplyPreset = (presetCounts: Partial<MixedPartyCounts>) => {
    onPartyCountsChange({
      ...EMPTY_PARTY_COUNTS,
      ...presetCounts,
    });
  };

  const isPresetActive = (presetCounts: Partial<MixedPartyCounts>) =>
    PARTY_CHARACTER_RULES.every(
      (rule) => (partyCounts[rule.id] || 0) === (presetCounts[rule.id] || 0)
    );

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
    const returnDate = addDaysIso(departureDate, Math.max(1, totalDays));
    const issuedAtLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    setReceipt({
      reference: refNumber,
      issuedAtLabel,
      travelerName: travelerName.trim(),
      email: email.trim(),
      departureDate,
      returnDate,
      totalDays,
      travelers: effectivePartySize,
      currency,
      rosterSummaryText: mixedSummary.rosterSummaryText,
      characterLines: mixedSummary.characterLines,
      packageTitle: activePackage ? activePackage.title : 'Pure Mexico Only (No Rio Leg)',
      packageCode: activePackage ? activePackage.code : null,
      brazilRoute: activePackage ? activePackage.route : null,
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
      rateAdjustmentAmount: totalCombinedAdjustment,
      rateAdjustmentFormatted:
        totalCombinedAdjustment !== 0 ? formatMoney(Math.abs(totalCombinedAdjustment)) : null,
      mexicoBirdFeeCount:
        activeMexico && mixedSummary.nonWaivedGuests > 0 ? activeBirdFees.length : 0,
      waivedGuestsCount: mixedSummary.waivedGuests,
      paymentLabel: activePackage ? activePayment.shortLabel : null,
      tourGuideLabel: `${activeTourGuide.shortLabel} (${activeTourGuide.roleTitle})`,
      rochaVazPerkLabel: activeRochaVazBusiness
        ? `${activeRochaVazBusiness.shortLabel} — ${activeRochaVazBusiness.agencyPerkTitle}`
        : null,
      rochaVazAddonFormatted: activeRochaVazBusiness
        ? rochaVazAddon === 0
          ? 'Courtesy'
          : `+${formatMoney(rochaVazAddon)}`
        : null,
      notes,
      totalFormatted: formatMoney(totalEstimate),
      scheduleSteps,
    });
  };

  const handleSaveConfirmedReceipt = async () => {
    if (!receipt || !onSaveReceiptToDrive) return;
    setIsSavingReceipt(true);
    setReceiptDriveMessage(null);
    const lines = [
      'ZE CARIOCA TRAVELING AGENCY — OFFICIAL 1940s BOARDING PASS & MANIFEST',
      `Reference: ${receipt.reference} (Issued ${receipt.issuedAtLabel})`,
      `Lead Traveler: ${receipt.travelerName} (${receipt.email})`,
      `Assigned Rio / Vila Xurupita Tour Guide: ${receipt.tourGuideLabel}`,
      receipt.rochaVazPerkLabel
        ? `Senhor Rocha Vaz Business Tie-In: ${receipt.rochaVazPerkLabel} (${receipt.rochaVazAddonFormatted || 'Included'})`
        : 'Senhor Rocha Vaz Business Tie-In: None',
      `Travel Dates: ${receipt.departureDate} -> ${receipt.returnDate} (${receipt.totalDays} Days)`,
      `Party Roster (${receipt.travelers} Guest(s)): ${receipt.rosterSummaryText}`,
      '--------------------------------------------------',
      'CHARACTER BILLING LEDGER:',
      ...receipt.characterLines.map((line) => {
        const pct = Math.round(line.zeMarkupRate * 100);
        const sign = line.netCharacterDelta < 0 ? '-' : '+';
        return `  • ${line.count}x ${line.name} (${pct > 0 ? `+${pct}%` : `${pct}%`}${
          line.birdTariffsWaived ? ', Bird Tariffs Waived' : ', Bird Tariffs Applied'
        }): ${
          line.netCharacterDelta === 0
            ? formatMoney(0)
            : `${sign}${formatMoney(Math.abs(line.netCharacterDelta))}`
        }`;
      }),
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
      '--------------------------------------------------',
      'DAY-BY-DAY EXPEDITION SEQUENCE:',
      ...receipt.scheduleSteps.map(
        (step) => `  [${step.dayRange}] ${step.title} — ${step.location} (${step.detail})`
      ),
      '--------------------------------------------------',
      `Combined Estimate (${receipt.currency}): ${receipt.totalFormatted}`,
    ].filter(Boolean);

    try {
      const fileName = `ze-carioca-boarding-pass-${receipt.reference.toLowerCase()}.txt`;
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

  return (
    <section
      id="book"
      className="py-16 md:py-20 border-t-[1.5px] border-[#1B2B20] bg-[#EFE9DB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="booking-section-header max-w-2xl mb-12">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
            07 · Interactive Trip Builder &amp; Boarding Pass
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1B2B20] tracking-[-0.02em] leading-[0.98] [text-wrap:balance]">
            Mix Duckburg travelers &amp; print your 1940s boarding pass
          </h2>
          <p className="mt-3 text-base text-[#425246] leading-relaxed">
            Combine Donald, Daisy, Huey, Dewey &amp; Louie, Scrooge, Goofy, Max, Mickey, or Minnie in one shared party—watch individual discounts and bird tariffs balance live across your day-by-day route before printing your Charter Boarding Pass.
          </p>
        </div>

        <div className="booking-grid grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="booking-primary-col lg:col-span-7 bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8 min-w-0">
            {receipt ? (
              <BoardingPassTicket
                receipt={receipt}
                formatMoney={formatMoney}
                isDriveConnected={isDriveConnected}
                isDriveSigningIn={isDriveSigningIn}
                isSavingReceipt={isSavingReceipt}
                receiptDriveMessage={receiptDriveMessage}
                onDriveSignIn={onDriveSignIn}
                onSaveToDrive={handleSaveConfirmedReceipt}
                onModify={() => setReceipt(null)}
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="traveler-name"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5"
                    >
                      Lead Traveler Full Name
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
                      placeholder="e.g., Donald Duck or Daisy Duck"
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

                {/* Package & Mexico Route Selectors */}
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

                {/* Lead Rio / Vila Xurupita Tour Guide Selector */}
                <div className="border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] p-3.5 sm:p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] inline-flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#B84724] shrink-0" aria-hidden="true" />
                      Rio &amp; Vila Xurupita Lead Tour Guide
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#164E36]">
                      {activeTourGuide.shortLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {TOUR_GUIDE_OPTIONS.map((guide) => {
                      const isActive = guide.id === selectedTourGuide;
                      return (
                        <button
                          key={guide.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => onSelectTourGuide(guide.id)}
                          className={`p-2 min-h-[48px] border text-left transition-colors flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                            isActive
                              ? 'bg-[#164E36] text-white border-[#1B2B20]'
                              : 'bg-white text-[#1B2B20] border-[#1B2B20]/40 hover:bg-[#EFE9DB]'
                          }`}
                        >
                          {guide.portrait && (
                            <img
                              src={guide.portrait}
                              alt={guide.label}
                              className={`w-10 h-10 border border-[#1B2B20] bg-white shrink-0 ${
                                guide.id === 'full-crew'
                                  ? 'object-cover'
                                  : 'object-contain object-center p-0.5'
                              }`}
                            />
                          )}
                          <div className="min-w-0">
                            <span className="block font-mono text-[10px] font-bold uppercase leading-tight truncate">
                              {guide.label}
                            </span>
                            <span
                              className={`block text-[10px] leading-tight truncate mt-0.5 ${
                                isActive ? 'text-[#DDAA33]' : 'text-[#425246]'
                              }`}
                            >
                              {guide.id === 'full-crew' ? 'Ze + Nestor + Pedrao' : guide.roleTitle}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-[#425246] leading-snug">
                    {activeTourGuide.specialty}
                  </p>
                </div>

                {/* Senhor Rocha Vaz Corporate Associate Holding Tie-In */}
                <div className="border-[1.5px] border-[#1B2B20] bg-[#FAF7F0] p-3.5 sm:p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="rocha-vaz-perk-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] inline-flex items-center gap-1.5"
                    >
                      <Landmark className="w-3.5 h-3.5 text-[#B84724] shrink-0" aria-hidden="true" />
                      Senhor Rocha Vaz Business Tie-In
                    </label>
                    <span className="font-mono text-[11px] font-bold text-[#164E36] tabular-nums">
                      {activeRochaVazBusiness
                        ? rochaVazAddon === 0
                          ? 'Included ($0 Courtesy)'
                          : `+${formatMoney(rochaVazAddon)}`
                        : 'None Selected'}
                    </span>
                  </div>
                  <select
                    id="rocha-vaz-perk-select"
                    value={selectedRochaVazBusinessId}
                    onChange={(e) =>
                      onSelectRochaVazBusiness(e.target.value as RochaVazBusinessId | 'none')
                    }
                    className="w-full min-h-[42px] px-3 py-2 text-xs sm:text-sm text-[#1B2B20] bg-white border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36]"
                  >
                    <option value="none">None — Standard Ze Carioca Agency Terms</option>
                    {ROCHA_VAZ_BUSINESSES.map((biz) => (
                      <option key={biz.id} value={biz.id}>
                        {biz.name} ({biz.addonUsd === 0 ? 'Included' : `+${formatMoney(convertUsd(biz.addonUsd))}`})
                      </option>
                    ))}
                  </select>
                  {activeRochaVazBusiness && (
                    <p className="text-xs text-[#425246] leading-snug">
                      <strong className="text-[#1B2B20]">{activeRochaVazBusiness.agencyPerkTitle}:</strong>{' '}
                      {activeRochaVazBusiness.agencyPerkDetail}
                    </p>
                  )}
                </div>

                {/* Mixed Duckburg Character Party Builder */}
                <div className="border-[1.5px] border-[#1B2B20] bg-[#FAF7F0]">
                  <div className="px-4 py-3 bg-[#EFE9DB] border-b border-[#1B2B20]/25 flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#B84724] shrink-0" aria-hidden="true" />
                        Mixed Duckburg &amp; Vila Xurupita Party Builder ({effectivePartySize}/12 Guests)
                      </p>
                      <p className="font-mono text-[11px] text-[#164E36] font-bold truncate mt-0.5">
                        {mixedSummary.rosterSummaryText}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onPartyCountsChange({ ...EMPTY_PARTY_COUNTS, donald: 1 })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B2B20] bg-white hover:bg-[#FAF7F0] border border-[#1B2B20] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        Reset (1 Donald)
                      </button>
                      <button
                        type="button"
                        aria-expanded={showPartyMatrix}
                        onClick={() => setShowPartyMatrix((prev) => !prev)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F8F5EE] bg-[#1B2B20] hover:bg-[#2F4435] border border-[#1B2B20] cursor-pointer"
                      >
                        {showPartyMatrix ? (
                          <>
                            Hide Roster
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            Edit Roster
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Quick Party Presets */}
                  <div className="px-4 py-2.5 border-b border-[#1B2B20]/15 bg-white flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#425246] mr-1 inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#B84724]" aria-hidden="true" />
                      Presets:
                    </span>
                    {PARTY_PRESETS.map((preset) => {
                      const active = isPresetActive(preset.counts);
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleApplyPreset(preset.counts)}
                          title={preset.description}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider border border-[#1B2B20] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#164E36] text-white'
                              : 'bg-[#FAF7F0] text-[#1B2B20] hover:bg-[#EFE9DB]'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" aria-hidden="true" />}
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {showPartyMatrix && (
                    <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PARTY_CHARACTER_RULES.map((rule) => {
                        const count = partyCounts[rule.id] || 0;
                        const activeLine = mixedSummary.characterLines.find((l) => l.id === rule.id);
                        const isDiscount = rule.zeMarkupRate < 0;
                        const isGouge = rule.zeMarkupRate > 0;
                        const canDecrement = count > 0 && effectivePartySize > 1;
                        const canIncrement = effectivePartySize < 12;
                        const xurupitaMember =
                          rule.id === 'nestor' || rule.id === 'pedrao'
                            ? VILA_XURUPITA_CREW.find((m) => m.id === rule.id)
                            : null;
                        const memberPortrait =
                          xurupitaMember?.portrait ||
                          (rule.id === 'rocha-vaz' ? ROCHA_VAZ_IMAGES.formalCutout : null);

                        return (
                          <div
                            key={rule.id}
                            className={`p-2.5 border transition-colors flex items-center justify-between gap-2.5 ${
                              count > 0
                                ? isDiscount
                                  ? 'bg-[#EAF4EE] border-[#164E36]'
                                  : 'bg-white border-[#1B2B20]'
                                : 'bg-white/75 border-[#1B2B20]/25'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {memberPortrait && (
                                <img
                                  src={memberPortrait}
                                  alt={rule.name}
                                  className="w-11 h-11 object-contain object-center border border-[#1B2B20] bg-white p-0.5 shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <p className="font-display text-base font-bold text-[#1B2B20] leading-tight truncate">
                                  {rule.name}
                                </p>
                                <p
                                  className={`font-mono text-[10px] font-bold leading-snug ${
                                    isDiscount
                                      ? 'text-[#164E36]'
                                      : isGouge
                                        ? 'text-[#B84724]'
                                        : 'text-[#425246]'
                                  }`}
                                >
                                  {rule.badgeLabel}
                                </p>
                              {count > 0 && activeLine && (
                                <p className="font-mono text-[10px] text-[#1B2B20]/80 mt-0.5 tabular-nums">
                                  Net tier impact:{' '}
                                  <strong
                                    className={
                                      activeLine.netCharacterDelta < 0
                                        ? 'text-[#164E36]'
                                        : activeLine.netCharacterDelta > 0
                                          ? 'text-[#B84724]'
                                          : 'text-[#1B2B20]'
                                    }
                                  >
                                    {activeLine.netCharacterDelta === 0
                                      ? formatMoney(0)
                                      : `${activeLine.netCharacterDelta > 0 ? '+' : ''}${formatMoney(
                                          activeLine.netCharacterDelta
                                        )}`}
                                  </strong>
                                </p>
                              )}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                aria-label={`Remove one ${rule.shortLabel}`}
                                disabled={!canDecrement}
                                onClick={() => handleAdjustCharacterCount(rule.id, -1)}
                                className="w-8 h-8 flex items-center justify-center border border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] disabled:opacity-35 disabled:cursor-not-allowed text-[#1B2B20] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span
                                aria-label={`${rule.shortLabel} count`}
                                className="w-7 text-center font-mono text-xs font-bold text-[#1B2B20] tabular-nums"
                              >
                                {count}
                              </span>
                              <button
                                type="button"
                                aria-label={`Add one ${rule.shortLabel}`}
                                disabled={!canIncrement}
                                onClick={() => handleAdjustCharacterCount(rule.id, 1)}
                                className="w-8 h-8 flex items-center justify-center border border-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] disabled:opacity-35 disabled:cursor-not-allowed text-[#1B2B20] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="px-4 py-2 bg-[#EFE9DB]/60 border-t border-[#1B2B20]/15 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#425246]">
                    <span>
                      Waived bird tariffs: <strong className="text-[#164E36]">{mixedSummary.waivedGuests} guest(s)</strong>
                    </span>
                    <span>
                      Adult tariffed guests: <strong className="text-[#B84724]">{mixedSummary.nonWaivedGuests} guest(s)</strong>
                    </span>
                  </div>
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
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1B2B20] mb-1.5">
                      Party Headcount &amp; Return
                    </span>
                    <div className="min-h-[44px] px-3.5 py-2 bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-bold text-[#1B2B20] tabular-nums">
                        {travelers} Guest{travelers === 1 ? '' : 's'}
                      </span>
                      <span className="text-[#164E36] font-bold tabular-nums">
                        Ret: {addDaysIso(departureDate, Math.max(1, totalDays))}
                      </span>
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
                    Generates printable 1940s Boarding Pass · Zero deposit
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto text-center px-6 py-3 min-h-[44px] font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
                  >
                    Issue Boarding Pass
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="booking-summary-aside lg:col-span-5 bg-[#1B2B20] text-[#F8F5EE] border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8 min-w-0">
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

            {/* Aside View Switcher: Fare Ledger vs Interactive Day-by-Day Trip Timeline */}
            <div
              role="tablist"
              aria-label="Booking summary view"
              className="mt-4 grid grid-cols-2 border border-white/30 bg-[#132017]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={asideTab === 'ledger'}
                onClick={() => setAsideTab('ledger')}
                className={`px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  asideTab === 'ledger'
                    ? 'bg-[#DDAA33] text-[#1B2B20]'
                    : 'text-[#D7E6DB] hover:text-white'
                }`}
              >
                Fare Ledger
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={asideTab === 'timeline'}
                onClick={() => setAsideTab('timeline')}
                className={`px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  asideTab === 'timeline'
                    ? 'bg-[#DDAA33] text-[#1B2B20]'
                    : 'text-[#D7E6DB] hover:text-white'
                }`}
              >
                Day Timeline ({totalDays}D)
              </button>
            </div>

            {asideTab === 'timeline' ? (
              <div className="py-5 space-y-3 border-b border-white/20">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#D7E6DB]">
                  <span>Depart: {departureDate}</span>
                  <span>Return: {addDaysIso(departureDate, Math.max(1, totalDays))}</span>
                </div>

                <ol className="space-y-2.5">
                  {scheduleSteps.map((step) => (
                    <li
                      key={step.id}
                      className="border border-white/20 bg-white/5 p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#DDAA33]">
                          {step.dayRange} · {step.transportMode}
                        </span>
                        {step.transportMode.toLowerCase().includes('rail') ? (
                          <TrainFront className="w-3.5 h-3.5 text-[#9FE2B4] shrink-0" aria-hidden="true" />
                        ) : step.region === 'brazil' ? (
                          <Building2 className="w-3.5 h-3.5 text-[#9FE2B4] shrink-0" aria-hidden="true" />
                        ) : step.region === 'mexico' ? (
                          <Compass className="w-3.5 h-3.5 text-[#DDAA33] shrink-0" aria-hidden="true" />
                        ) : (
                          <Plane className="w-3.5 h-3.5 text-[#DDAA33] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="font-semibold text-[#F8F5EE] leading-snug">
                        {step.title}
                      </p>
                      <p className="text-[11px] text-[#D7E6DB] leading-relaxed">
                        <MapPin className="w-3 h-3 inline mr-1 -mt-0.5 text-[#DDAA33]" aria-hidden="true" />
                        {step.location} — {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <>
                <div className="py-5 space-y-3.5 border-b border-white/20 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                      <Compass className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                      Rio Tour Guide
                    </span>
                    <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                      {activeTourGuide.shortLabel}
                    </span>
                  </div>

                  {activeRochaVazBusiness && (
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                        <Landmark className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                        Rocha Vaz Holding
                      </span>
                      <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                        {activeRochaVazBusiness.shortLabel}
                      </span>
                    </div>
                  )}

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
                      <Users className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                      Mixed Party
                    </span>
                    <span className="text-[#F8F5EE] font-medium text-right min-w-0 break-words">
                      {mixedSummary.rosterSummaryText}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[#D7E6DB] inline-flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-4 h-4 text-[#DDAA33]" aria-hidden="true" />
                      Total Duration
                    </span>
                    <span className="font-mono text-[#F8F5EE] tabular-nums shrink-0">
                      {totalDays} Days ({scheduleSteps.length} Legs)
                    </span>
                  </div>
                </div>

                {/* Per-Character Adjustment Mini-Ledger */}
                <div className="py-4 border-b border-white/20 space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                    Per-Character Tier Ledger
                  </p>
                  {mixedSummary.characterLines.map((line) => (
                    <div
                      key={line.id}
                      className="flex items-baseline justify-between gap-2 text-xs"
                    >
                      <span className="text-[#D7E6DB] min-w-0">
                        {line.count}x {line.shortLabel} ({line.zeMarkupRate > 0 ? '+' : ''}
                        {Math.round(line.zeMarkupRate * 100)}%)
                      </span>
                      <span
                        className={`font-mono tabular-nums shrink-0 ${
                          line.netCharacterDelta < 0
                            ? 'text-[#9FE2B4]'
                            : line.netCharacterDelta > 0
                              ? 'text-[#DDAA33]'
                              : 'text-[#F8F5EE]'
                        }`}
                      >
                        {line.netCharacterDelta === 0
                          ? formatMoney(0)
                          : `${line.netCharacterDelta > 0 ? '+' : ''}${formatMoney(
                              line.netCharacterDelta
                            )}`}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="pt-5 space-y-2.5">
              {activePackage && (
                <>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                    <span className="min-w-0">Brazil package ({effectivePartySize}x)</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {formatMoney(packageSubtotal)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                    <span className="min-w-0">Rio hotel &amp; Ze&rsquo;s laid-back fee</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {formatMoney(hotelSubtotal + zeFee + paymentAdjustment)}
                    </span>
                  </div>
                  {mixedSummary.brazilRateDiscount < 0 && (
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B4]">
                      <span className="min-w-0">Courtesy &amp; family Brazil discounts</span>
                      <span className="font-mono tabular-nums shrink-0">
                        {formatMoney(mixedSummary.brazilRateDiscount)}
                      </span>
                    </div>
                  )}
                </>
              )}

              {activeMexico && (
                <>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                    <span className="min-w-0">Mexico leg ({effectivePartySize}x)</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {formatMoney(mexicoSubtotal)}
                    </span>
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
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#9FE2B2]">
                        <span className="min-w-0">
                          Yucatan activities ({activeYucatanActivities.length}x · {effectivePartySize} guests)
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
                            {activeMexicoPayment.shortLabel} customs &amp; character fees
                          </span>
                          <span className="font-mono tabular-nums shrink-0">
                            +
                            {formatMoney(
                              mexicoCdmxHotelBill.paymentProcessingFee +
                                mexicoCdmxHotelBill.paymentCustomsDuty +
                                mexicoCdmxHotelBill.paymentCustomsFixed +
                                mexicoCdmxHotelBill.characterCustomsFee
                            )}
                          </span>
                        </div>
                      </>
                    )
                  )}

                  {activeMexicoFlight && (
                    <>
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                        <span className="min-w-0">
                          Airfare DBK &rarr; {activeMexicoFlight.airportCode} ({activeMexicoCabin.shortLabel} · {effectivePartySize}x)
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          {formatMoney(mexicoFlightBaseSubtotal + mexicoFlightBagSubtotal)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3 text-xs text-[#D7E6DB]">
                        <span className="min-w-0">
                          DBK departure + {activeMexicoFlight.airportCode} TUA &amp; fuel fees
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          +{formatMoney(mexicoFlightTaxesSubtotal)}
                        </span>
                      </div>
                    </>
                  )}

                  {(mixedSummary.birdFeeSubtotal > 0 || mixedSummary.guestExclusiveSubtotal > 0) && (
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                      <span className="min-w-0">
                        Avian &amp; exclusive fees ({mixedSummary.nonWaivedGuests} adult guests)
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        +{formatMoney(mixedSummary.birdFeeSubtotal + mixedSummary.guestExclusiveSubtotal)}
                      </span>
                    </div>
                  )}

                  {mixedSummary.mexicoCombinedMultiplierAmount !== 0 && (
                    <div
                      className={`flex items-baseline justify-between gap-3 text-xs ${
                        mixedSummary.mexicoCombinedMultiplierAmount < 0
                          ? 'text-[#9FE2B4]'
                          : 'text-[#DDAA33]'
                      }`}
                    >
                      <span className="min-w-0">
                        Net mixed-party Mexico &amp; airfare multiplier
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {mixedSummary.mexicoCombinedMultiplierAmount > 0 ? '+' : ''}
                        {formatMoney(mixedSummary.mexicoCombinedMultiplierAmount)}
                      </span>
                    </div>
                  )}
                </>
              )}

              {activeRochaVazBusiness && (
                <div className="flex items-baseline justify-between gap-3 text-xs text-[#DDAA33]">
                  <span className="min-w-0">
                    Rocha Vaz Associate ({activeRochaVazBusiness.shortLabel})
                  </span>
                  <span className="font-mono tabular-nums shrink-0">
                    {rochaVazAddon === 0 ? formatMoney(0) : `+${formatMoney(rochaVazAddon)}`}
                  </span>
                </div>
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
