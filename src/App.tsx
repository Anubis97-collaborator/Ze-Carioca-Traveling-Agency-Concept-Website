import { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { ArrowRight, Check, Music, Volume2, VolumeX } from 'lucide-react';
import {
  AGENCY_IMAGES,
  BIRD_SPECIES,
  buildPartyFromSingleProfile,
  DEFAULT_MEXICO_BIRD_FEE_IDS,
  DEFAULT_PACKING_ITEMS,
  DEFAULT_YUCATAN_ACTIVITY_IDS,
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  EMPTY_PARTY_COUNTS,
  MEXICO_AIRLINE_ROUTES,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_CABIN_CLASSES,
  MEXICO_DESTINATIONS,
  MEXICO_HOTELS_1940S,
  MEXICO_PAYMENT_METHODS,
  MexicoCabinId,
  MexicoFlightId,
  MexicoPaymentMethodId,
  MixedPartyCounts,
  PackageCategory,
  PackingItem,
  PARTY_CHARACTER_RULES,
  PaymentMethodId,
  RIO_HOTELS_1940S,
  RIO_PACKAGES,
  RioTourGuideId,
  ROCHA_VAZ_BUSINESSES,
  RochaVazBusinessId,
  TESTIMONIALS,
  TOUR_GUIDE_OPTIONS,
  YUCATAN_ACTIVITIES,
  YUCATAN_LODGES,
} from './data/travelData';
import { TopBar } from './components/TopBar';
import { QuickJumpBar } from './components/QuickJumpBar';
import { ResilientImage } from './components/ResilientImage';
import { PackingChecklist } from './components/PackingChecklist';
import { BookingSection } from './components/BookingSection';
import { ZeBioSection } from './components/ZeBioSection';
import { RochaVazSection } from './components/RochaVazSection';
import { HotelsSection } from './components/HotelsSection';
import { MexicoSection } from './components/MexicoSection';
import { FloatingSambaNotes } from './components/FloatingSambaNotes';
import { ZeChatWidget } from './components/ZeChatWidget';
import { mariachiAudio } from './lib/mariachiAudio';
import { sambaAudio, SambaVariant } from './lib/sambaAudio';
import {
  ActiveTripSnapshot,
  GoogleDriveSection,
} from './components/GoogleDriveSection';
import {
  clearCachedAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from './lib/googleAuth';
import {
  createDriveFile,
  DriveAuthError,
  getOrCreateAgencyFolder,
} from './lib/googleDrive';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<PackageCategory>('all');
  const [currency, setCurrency] = useState<'USD' | 'BRL'>('USD');
  const [sambaSoundEnabled, setSambaSoundEnabled] = useState<boolean>(false);
  const [hoveredPackageId, setHoveredPackageId] = useState<string | null>(null);
  const [activeBirdId, setActiveBirdId] = useState<string>(BIRD_SPECIES[0].id);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(RIO_PACKAGES[0].id);
  const [selectedHotelId, setSelectedHotelId] = useState<string>(RIO_HOTELS_1940S[0].id);
  const [hotelNights, setHotelNights] = useState<number>(4);
  const [paymentMethodId, setPaymentMethodId] = useState<PaymentMethodId>('cash');
  const [selectedMexicoId, setSelectedMexicoId] = useState<string>('');
  const [selectedMexicoHotelId, setSelectedMexicoHotelId] = useState<string>(
    MEXICO_HOTELS_1940S[0].id
  );
  const [mexicoHotelNights, setMexicoHotelNights] = useState<number>(3);
  const [mexicoPaymentMethodId, setMexicoPaymentMethodId] =
    useState<MexicoPaymentMethodId>('cash');
  const [selectedBirdFeeIds, setSelectedBirdFeeIds] = useState<string[]>(
    DEFAULT_MEXICO_BIRD_FEE_IDS
  );
  const [selectedDuckburgGuest, setSelectedDuckburgGuest] =
    useState<DuckburgGuestId>('donald');
  const [partyCounts, setPartyCounts] = useState<MixedPartyCounts>(() => ({
    ...EMPTY_PARTY_COUNTS,
    donald: 1,
    daisy: 1,
  }));
  const [selectedTourGuide, setSelectedTourGuide] =
    useState<RioTourGuideId>('full-crew');
  const [selectedRochaVazBusinessId, setSelectedRochaVazBusinessId] =
    useState<RochaVazBusinessId | 'none'>('anacozeca');
  const [isZeChatOpen, setIsZeChatOpen] = useState<boolean>(false);
  const [queuedChatPrompt, setQueuedChatPrompt] = useState<string | null>(null);
  const [travelers, setTravelers] = useState<number>(2);
  const [selectedMexicoFlightId, setSelectedMexicoFlightId] =
    useState<MexicoFlightId>('flight-mex');
  const [bookingMexicoFlightId, setBookingMexicoFlightId] =
    useState<MexicoFlightId | ''>('flight-mex');
  const [selectedMexicoCabinId, setSelectedMexicoCabinId] =
    useState<MexicoCabinId>('economy');
  const [includeMexicoCheckedBag, setIncludeMexicoCheckedBag] =
    useState<boolean>(false);
  const [selectedYucatanLodgeId, setSelectedYucatanLodgeId] = useState<string>(
    YUCATAN_LODGES[0].id
  );
  const [yucatanNights, setYucatanNights] = useState<number>(4);
  const [selectedYucatanActivityIds, setSelectedYucatanActivityIds] = useState<string[]>(
    DEFAULT_YUCATAN_ACTIVITY_IDS
  );

  const [packingItems, setPackingItems] = useState<PackingItem[]>(() => {
    try {
      const saved = localStorage.getItem('ze_carioca_packing_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to defaults
    }
    return DEFAULT_PACKING_ITEMS;
  });

  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [driveToken, setDriveToken] = useState<string | null>(null);
  const [needsDriveAuth, setNeedsDriveAuth] = useState<boolean>(true);
  const [isDriveSigningIn, setIsDriveSigningIn] = useState<boolean>(false);
  const [driveAuthError, setDriveAuthError] = useState<string | null>(null);
  const [externalDriveNotice, setExternalDriveNotice] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setDriveUser(user);
        setDriveToken(token);
        setNeedsDriveAuth(false);
        setDriveAuthError(null);
      },
      () => {
        setDriveUser(null);
        setDriveToken(null);
        setNeedsDriveAuth(true);
      }
    );
    return unsubscribe;
  }, []);

  const handleDriveSignIn = async () => {
    setIsDriveSigningIn(true);
    setDriveAuthError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setDriveUser(result.user);
        setDriveToken(result.accessToken);
        setNeedsDriveAuth(false);
      }
    } catch (err) {
      setDriveAuthError(
        err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.'
      );
    } finally {
      setIsDriveSigningIn(false);
    }
  };

  const handleDriveSignOut = async () => {
    await logout();
    setDriveUser(null);
    setDriveToken(null);
    setNeedsDriveAuth(true);
    setExternalDriveNotice(null);
  };

  const handleDriveSessionExpired = () => {
    clearCachedAccessToken();
    setDriveToken(null);
    setNeedsDriveAuth(true);
  };

  const handleSaveReceiptToDrive = async (fileName: string, content: string) => {
    if (!driveToken) {
      handleDriveSessionExpired();
      throw new DriveAuthError();
    }
    try {
      const folderId = await getOrCreateAgencyFolder(driveToken);
      await createDriveFile(driveToken, {
        name: fileName,
        content,
        mimeType: 'text/plain',
        folderId,
      });
      setExternalDriveNotice(
        `Saved confirmed manifest "${fileName}" to your Google Drive Travel Vault.`
      );
    } catch (err) {
      if (err instanceof DriveAuthError) {
        handleDriveSessionExpired();
      }
      throw err;
    }
  };

  useEffect(() => {
    return () => {
      sambaAudio.stop();
    };
  }, []);

  const handleToggleSambaSound = () => {
    setSambaSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        mariachiAudio.stop();
        sambaAudio.unlockAndChime();
        if (hoveredPackageId) {
          sambaAudio.start(hoveredPackageId as SambaVariant);
        }
      } else {
        sambaAudio.stop();
      }
      return next;
    });
  };

  const handlePackageCardEnter = (pkgId: string) => {
    setHoveredPackageId(pkgId);
    if (sambaSoundEnabled) {
      mariachiAudio.stop();
      sambaAudio.start(pkgId as SambaVariant);
    }
  };

  const handlePackageCardLeave = (pkgId: string) => {
    setHoveredPackageId((current) => {
      if (current === pkgId) {
        sambaAudio.stop();
        return null;
      }
      return current;
    });
  };

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const filteredPackages =
    selectedCategory === 'all'
      ? RIO_PACKAGES
      : RIO_PACKAGES.filter((pkg) => pkg.category === selectedCategory);

  const activeBird =
    BIRD_SPECIES.find((bird) => bird.id === activeBirdId) || BIRD_SPECIES[0];

  const scrollToBooking = (packageId?: string) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
    }
  };

  const handleSelectMexicoDestination = (mexicoId: string) => {
    setSelectedMexicoId(mexicoId);
    const dest = MEXICO_DESTINATIONS.find((d) => d.id === mexicoId);
    if (dest) {
      const matchedFlight: MexicoFlightId =
        dest.id === 'mexico-veracruz'
          ? 'flight-ver'
          : dest.category === 'colonial'
            ? 'flight-gdl'
            : dest.category === 'yucatan-mayan'
              ? 'flight-cun'
              : 'flight-mex';
      setSelectedMexicoFlightId(matchedFlight);
      setBookingMexicoFlightId(matchedFlight);
    }
    scrollToBooking();
  };

  const handleApplyFlightToBooking = (
    flightId: MexicoFlightId,
    linkedDestId: string
  ) => {
    setSelectedMexicoFlightId(flightId);
    setBookingMexicoFlightId(flightId);
    if (!selectedMexicoId) {
      setSelectedMexicoId(linkedDestId);
    }
    scrollToBooking();
  };

  const handleApplyMexicoHotelToBooking = () => {
    if (!selectedMexicoId) {
      setSelectedMexicoId(MEXICO_DESTINATIONS[0].id);
    }
    scrollToBooking();
  };

  const handleToggleBirdFee = (feeId: string) => {
    setSelectedBirdFeeIds((prev) =>
      prev.includes(feeId) ? prev.filter((id) => id !== feeId) : [...prev, feeId]
    );
  };

  const handleSelectAllBirdFees = () => {
    setSelectedBirdFeeIds(MEXICO_BIRD_SURCHARGES.map((fee) => fee.id));
  };

  const handleResetBirdFees = () => {
    setSelectedBirdFeeIds(DEFAULT_MEXICO_BIRD_FEE_IDS);
  };

  const handleToggleYucatanActivity = (activityId: string) => {
    setSelectedYucatanActivityIds((prev) =>
      prev.includes(activityId)
        ? prev.filter((id) => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleSelectDuckburgGuest = (guestId: DuckburgGuestId) => {
    setSelectedDuckburgGuest(guestId);
    const profile = DUCKBURG_GUEST_PROFILES.find((p) => p.id === guestId);
    const nextSize = profile ? profile.recommendedPartySize : 1;
    setTravelers(nextSize);
    setPartyCounts(buildPartyFromSingleProfile(guestId, nextSize));
  };

  const handlePartyCountsChange = (nextCounts: MixedPartyCounts) => {
    setPartyCounts(nextCounts);
    const total = Math.max(
      1,
      Object.values(nextCounts).reduce((sum, count) => sum + count, 0)
    );
    setTravelers(total);
    const primaryProfile: DuckburgGuestId =
      nextCounts.scrooge > 0
        ? 'scrooge'
        : nextCounts.donald > 0
          ? 'donald'
          : nextCounts.mickey > 0 || nextCounts.minnie > 0 || nextCounts['morty-ferdie'] > 0
            ? 'mickey-minnie-nephews'
            : nextCounts.goofy > 0 || nextCounts.max > 0
              ? 'goofy-max'
              : nextCounts.daisy > 0
                ? 'daisy'
                : nextCounts.nephews > 0
                  ? 'nephews'
                  : 'standard';
    setSelectedDuckburgGuest(primaryProfile);
  };

  const handleAddCrewToParty = (memberId: 'nestor' | 'pedrao') => {
    const total = Object.values(partyCounts).reduce((sum, count) => sum + count, 0);
    if (total >= 12) return;
    handlePartyCountsChange({
      ...partyCounts,
      [memberId]: (partyCounts[memberId] || 0) + 1,
    });
  };

  const handleAddRochaVazToParty = () => {
    const total = Object.values(partyCounts).reduce((sum, count) => sum + count, 0);
    if (total >= 12) return;
    handlePartyCountsChange({
      ...partyCounts,
      'rocha-vaz': (partyCounts['rocha-vaz'] || 0) + 1,
    });
  };

  const handleAskZeAboutRochaVaz = () => {
    setQueuedChatPrompt(
      'Tell me about Senhor Rocha Vaz and all of his businesses in the comics—especially ANACOZECA and the Guanabara Yacht Club!'
    );
    setIsZeChatOpen(true);
  };

  const formatPrice = (usd: number, brl: number) =>
    currency === 'USD'
      ? `$${usd.toLocaleString('en-US')}`
      : `R$ ${brl.toLocaleString('en-US')}`;

  const tripSnapshot: ActiveTripSnapshot = useMemo(() => {
    const activePkg =
      selectedPackageId === ''
        ? null
        : RIO_PACKAGES.find((p) => p.id === selectedPackageId) || RIO_PACKAGES[0];
    const activeHotel =
      RIO_HOTELS_1940S.find((h) => h.id === selectedHotelId) || RIO_HOTELS_1940S[0];
    const activeMexico =
      MEXICO_DESTINATIONS.find((d) => d.id === selectedMexicoId) || null;
    const guestProfile =
      DUCKBURG_GUEST_PROFILES.find((g) => g.id === selectedDuckburgGuest) ||
      DUCKBURG_GUEST_PROFILES[0];
    const yucatanLodge =
      YUCATAN_LODGES.find((l) => l.id === selectedYucatanLodgeId) || YUCATAN_LODGES[0];
    const yucatanActs = YUCATAN_ACTIVITIES.filter((a) =>
      selectedYucatanActivityIds.includes(a.id)
    );
    const birdFees = MEXICO_BIRD_SURCHARGES.filter((f) =>
      selectedBirdFeeIds.includes(f.id)
    );
    const cdmxHotel =
      MEXICO_HOTELS_1940S.find((h) => h.id === selectedMexicoHotelId) ||
      MEXICO_HOTELS_1940S[0];
    const cdmxPayment =
      MEXICO_PAYMENT_METHODS.find((m) => m.id === mexicoPaymentMethodId) ||
      MEXICO_PAYMENT_METHODS[0];
    const flightRoute = bookingMexicoFlightId
      ? MEXICO_AIRLINE_ROUTES.find((r) => r.id === bookingMexicoFlightId) || null
      : null;
    const flightCabin =
      MEXICO_CABIN_CLASSES.find((c) => c.id === selectedMexicoCabinId) ||
      MEXICO_CABIN_CLASSES[0];

    const titleParts: string[] = [];
    if (activePkg) titleParts.push(activePkg.title);
    if (activeMexico) titleParts.push(`${activeMexico.wingLabel}: ${activeMexico.title}`);
    const itineraryTitle =
      titleParts.length > 0 ? titleParts.join(' + ') : 'Custom Duckburg Itinerary';

    const summaryLines = [
      'ZE CARIOCA TRAVELING AGENCY — SAVED ITINERARY DRAFT',
      `Currency: ${currency}`,
      `Party Size: ${travelers} Guest(s)`,
      '====================================================',
      activePkg
        ? `BRAZIL LEG: ${activePkg.title} (${activePkg.durationDays}d · ${activePkg.route})`
        : 'BRAZIL LEG: Skipped (Pure Mexico Only)',
      activePkg
        ? `RIO HOTEL: ${activeHotel.name} (${hotelNights} nights)`
        : '',
      `RIO TOUR GUIDE: ${
        (
          TOUR_GUIDE_OPTIONS.find((g) => g.id === selectedTourGuide) ||
          TOUR_GUIDE_OPTIONS[0]
        ).shortLabel
      } — ${
        (
          TOUR_GUIDE_OPTIONS.find((g) => g.id === selectedTourGuide) ||
          TOUR_GUIDE_OPTIONS[0]
        ).roleTitle
      }`,
      activeMexico
        ? `MEXICO LEG: [${activeMexico.wingLabel}] ${activeMexico.title} (${activeMexico.durationDays}d)`
        : 'MEXICO LEG: Not added',
      activeMexico && flightRoute
        ? `MEXICO FLIGHT: ${flightRoute.airlineName} ${flightRoute.flightCode} (DBK -> ${flightRoute.airportCode} · ${flightCabin.shortLabel})`
        : '',
      activeMexico && activeMexico.category === 'yucatan-mayan'
        ? `YUCATAN LODGE: ${yucatanLodge.name} (${yucatanNights} nights · $${yucatanLodge.nightlyUsd}/N)`
        : activeMexico
        ? `CDMX 1940s HOTEL: ${cdmxHotel.name} (${mexicoHotelNights} nights · ${cdmxPayment.shortLabel} · ${cdmxPayment.taxBreakdownLabel} · ${guestProfile.hotelCustomsLabel})`
        : '',
      activeMexico && activeMexico.category === 'yucatan-mayan'
        ? `YUCATAN ACTIVITIES (${yucatanActs.length}): ${
            yucatanActs.map((a) => `${a.title} (+$${a.priceUsd})`).join('; ') || 'None'
          }`
        : '',
      `TRAVELER PRICING TIER: ${guestProfile.name} (${guestProfile.zeMarkupLabel})`,
      `MIXED PARTY ROSTER: ${
        PARTY_CHARACTER_RULES.filter((r) => (partyCounts[r.id] || 0) > 0)
          .map((r) => `${partyCounts[r.id]}x ${r.shortLabel}`)
          .join(' + ') || '1x Donald'
      }`,
      selectedRochaVazBusinessId !== 'none'
        ? `ROCHA VAZ ASSOCIATE HOLDING: ${
            (
              ROCHA_VAZ_BUSINESSES.find((b) => b.id === selectedRochaVazBusinessId) ||
              ROCHA_VAZ_BUSINESSES[0]
            ).name
          }`
        : '',
      activeMexico
        ? guestProfile.birdTariffsWaived
          ? 'ZE BIRD TARIFFS: Waived ($0 · Courtesy / Family Tier)'
          : `ZE BIRD TARIFFS (${birdFees.length}): ${
              birdFees.map((f) => `${f.label} (+$${f.feeUsd})`).join('; ') || 'None'
            }`
        : '',
    ].filter(Boolean);

    const packingLines = [
      'DUCKBURG DEPARTURE PACKING CHECKLIST',
      `Packed: ${packingItems.filter((i) => i.packed).length} / ${packingItems.length}`,
      '====================================',
      ...packingItems.map(
        (item) => `[${item.packed ? 'x' : ' '}] ${item.title} — ${item.note}`
      ),
    ];

    return {
      itineraryTitle,
      summaryText: summaryLines.join('\n'),
      packingChecklistText: packingLines.join('\n'),
    };
  }, [
    bookingMexicoFlightId,
    currency,
    hotelNights,
    mexicoHotelNights,
    mexicoPaymentMethodId,
    packingItems,
    partyCounts,
    selectedBirdFeeIds,
    selectedDuckburgGuest,
    selectedHotelId,
    selectedMexicoCabinId,
    selectedMexicoHotelId,
    selectedMexicoId,
    selectedPackageId,
    selectedRochaVazBusinessId,
    selectedTourGuide,
    selectedYucatanActivityIds,
    selectedYucatanLodgeId,
    travelers,
    yucatanNights,
  ]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1B2B20]">
      <TopBar onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        {/* Broadsheet Hero Dossier */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-12 md:pt-12 md:pb-16">
          <div className="border-[1.5px] border-[#1B2B20] bg-white grid lg:grid-cols-12 items-stretch">
            {/* Left Broadsheet Dossier Column (Variation 1 left panel essence) */}
            <div className="lg:col-span-5 bg-[#EFE9DB] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] flex flex-col justify-between">
              <div className="p-4 sm:p-6 md:p-8 border-b-[1.5px] border-[#1B2B20]">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-3">
                  Dossier 01 · Rio de Janeiro · Est. 1942
                </p>
                <h1 className="font-display text-[clamp(2.85rem,5vw,4.35rem)] font-bold leading-[0.88] tracking-[-0.03em] text-[#1B2B20] [text-wrap:balance]">
                  Samba in Rio
                </h1>
                <p className="mt-5 text-sm md:text-base text-[#1B2B20]/90 leading-relaxed max-w-md">
                  Have you ever been to Rio? Would you like to know the Samba? Come and see Rio de Janeiro, Brazil for the{' '}
                  <em className="italic font-semibold text-[#1B2B20]">best prices</em> under the sun—only at{' '}
                  <strong className="font-semibold text-[#1B2B20]">Ze Carioca Traveling Agency</strong>.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#experiences"
                    className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-white bg-[#B84724] hover:bg-[#99391B] border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B84724]"
                  >
                    Explore Packages
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#packing-list"
                    className="px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#1B2B20] bg-white hover:bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0"
                  >
                    Duckburg List
                  </a>
                </div>
              </div>

              {/* 2x2 Broadsheet Metrics Strip */}
              <div className="grid grid-cols-2 bg-white border-b-[1.5px] border-[#1B2B20]">
                <div className="p-4 border-r border-b border-[#1B2B20]/15">
                  <p className="font-mono text-lg md:text-xl font-bold text-[#164E36] tabular-nums">
                    12h 40m
                  </p>
                  <p className="mt-1 text-xs text-[#1B2B20]/75 leading-snug">
                    Direct approach from Duckburg via LATAM
                  </p>
                </div>
                <div className="p-4 border-b border-[#1B2B20]/15">
                  <p className="font-mono text-lg md:text-xl font-bold text-[#164E36] tabular-nums">
                    28°C
                  </p>
                  <p className="mt-1 text-xs text-[#1B2B20]/75 leading-snug">
                    Sunlit Copacabana year-round weather
                  </p>
                </div>
                <div className="p-4 border-r border-[#1B2B20]/15">
                  <p className="font-mono text-lg md:text-xl font-bold text-[#164E36] tabular-nums">
                    100%
                  </p>
                  <p className="mt-1 text-xs text-[#1B2B20]/75 leading-snug">
                    Live Samba nights &amp; acoustic jams
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-lg md:text-xl font-bold text-[#B84724] tabular-nums">
                    0
                  </p>
                  <p className="mt-1 text-xs text-[#1B2B20]/75 leading-snug">
                    Scrooge dimes accepted (Cash only)
                  </p>
                </div>
              </div>

              {/* Vault Dispatch Banner */}
              <div className="bg-[#1B2B20] text-[#F8F5EE] px-4 sm:px-5 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    Google Drive Travel Vault
                  </p>
                  <p className="font-mono text-[10px] text-[#EFE9DB]/75 truncate">
                    Cloud export for Duckburg itineraries
                  </p>
                </div>
                <a
                  href="#drive-vault"
                  className="px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border border-[#1B2B20] whitespace-nowrap shrink-0 transition-colors"
                >
                  Open Vault
                </a>
              </div>
            </div>

            {/* Right Dominant Copacabana Visual Frame */}
            <div className="lg:col-span-7 flex flex-col min-w-0">
              <div className="relative flex-1 bg-[#EFE9DB] min-h-[260px] sm:min-h-[300px] lg:min-h-[440px]">
                <ResilientImage
                  src={AGENCY_IMAGES.heroCopacabana}
                  alt="Rio de Janeiro Copacabana Beach promenade and Sugarloaf Mountain at golden hour"
                  aspectClassName="aspect-[16/9]"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle="Copacabana Promenade · Rio de Janeiro"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 sm:p-5 md:p-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#DDAA33]">
                    Copacabana Boardwalk · Guanabara Bay · Year-Round Departures
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF7F0] border-t-[1.5px] border-[#1B2B20] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div className="font-mono text-xs text-[#1B2B20] min-w-0">
                  <span className="font-bold text-[#B84724]">ACTIVE LEDGER:</span>{' '}
                  <span className="break-words">{tripSnapshot.itineraryTitle}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B2B20]/70">
                    {currency}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToBooking()}
                    className="px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-white bg-[#164E36] hover:bg-[#103A28] border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reserve Desk
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <QuickJumpBar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
          <div className="copacabana-wave-divider" aria-hidden="true" />
        </div>

        {/* Section 1: Curated Packages, Aerial Approach & Ze Carioca Host */}
        <section id="experiences" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="mb-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
              01 · Curated Brazilian Escapes
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance] max-w-2xl">
              Best prices under the sun, planned with zero stress
            </h2>
          </div>

          {/* Variation 1 Sub-Nav Bar */}
          <div className="bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] px-4 sm:px-5 py-3.5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#1B2B20]">
              Select Itinerary Category:
            </span>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div
                role="group"
                aria-label="Filter Rio packages"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(
                  [
                    { id: 'all', label: 'All Escapes' },
                    { id: 'samba', label: 'Beach & Samba' },
                    { id: 'aerial', label: 'Aerial & Peaks' },
                    { id: 'rainforest', label: 'Rainforest' },
                    { id: 'bahia', label: 'Bahia by Rail' },
                    { id: 'amazon', label: 'Amazon' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                      selectedCategory === tab.id
                        ? 'bg-[#1B2B20] text-white'
                        : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Display currency"
                className="inline-flex items-center border-[1.5px] border-[#1B2B20] bg-white"
              >
                {(['USD', 'BRL'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setCurrency(unit)}
                    className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                      currency === unit
                        ? 'bg-[#164E36] text-white'
                        : 'text-[#1B2B20] hover:bg-[#EFE9DB]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-pressed={sambaSoundEnabled}
                onClick={handleToggleSambaSound}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 min-h-[36px] font-mono text-[11px] font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B84724] ${
                  sambaSoundEnabled
                    ? 'bg-[#B84724] text-white hover:bg-[#99391B]'
                    : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                }`}
              >
                {sambaSoundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{sambaSoundEnabled ? 'Aquarela Sound: On' : 'Aquarela Sound: Off'}</span>
              </button>
            </div>
          </div>

          {/* Asymmetric Broadsheet: Aerial Approach + Ze Carioca Concierge Desk */}
          <div className="grid lg:grid-cols-12 border-[1.5px] border-[#1B2B20] bg-white mb-10 items-stretch">
            <div className="lg:col-span-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20] flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DB]">
                <ResilientImage
                  src={AGENCY_IMAGES.aerialApproach}
                  alt="On Approach to Rio from the air by LATAM Brasil over Guanabara Bay"
                  aspectClassName="aspect-[16/10]"
                  className="w-full h-full object-cover"
                  fallbackTitle="On Approach to Rio by LATAM Brasil"
                />
              </div>
              <div className="p-4 sm:p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-t-[1.5px] border-[#1B2B20] bg-[#FAF7F0]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84724] mb-1">
                    Flight Approach · LATAM Brasil · Window Seat Included
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#1B2B20]">
                    On Approach to Rio from the air
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold text-[#164E36] tabular-nums sm:whitespace-nowrap shrink-0">
                  GIG Terminal · 20 min to Beach
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#EFE9DB] p-4 sm:p-6 md:p-7 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724] mb-2">
                  Duckburg Charter Desk
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                  Hosted personally by Ze Carioca
                </h3>
                <p className="mt-3 text-sm text-[#1B2B20]/85 leading-relaxed">
                  Born in Rio de Janeiro on August 24, 1942, Ze teams up with lifelong Vila Xurupita neighbors Nestor (ledger &amp; logistics) and Pedrao (portage &amp; percussion) to coordinate every transfer from Galeao straight to Copacabana.
                </p>

                <dl className="mt-6 pt-5 border-t border-[#1B2B20]/20 space-y-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#1B2B20]/70">Carrier</dt>
                    <dd className="font-semibold text-[#1B2B20]">LATAM Brasil</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#1B2B20]/70">Departure Hub</dt>
                    <dd className="font-mono font-bold text-[#1B2B20] tabular-nums">Duckburg (DBK)</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#1B2B20]/70">Arrival Gate</dt>
                    <dd className="font-mono font-bold text-[#1B2B20] tabular-nums">Rio (GIG)</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-[#1B2B20]/20">
                <a
                  href="#ze-bio"
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#164E36] hover:text-[#B84724] underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  Read Ze&rsquo;s Full Bio
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Rio City Packages Broadsheet Grid */}
          {filteredPackages.some((pkg) => !pkg.image) && (() => {
            const rioCityPackages = filteredPackages.filter((pkg) => !pkg.image);
            return (
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1B2B20]/20 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#1B2B20]/85 min-w-0">
                    <Music className="w-4 h-4 text-[#B84724] shrink-0" aria-hidden="true" />
                    <span>
                      Hover any Rio package card for floating musical notes
                      {sambaSoundEnabled
                        ? ' & classic "Aquarela do Brasil" rhythm'
                        : ' · turn on Aquarela Sound to listen'}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-pressed={sambaSoundEnabled}
                    onClick={handleToggleSambaSound}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36] ${
                      sambaSoundEnabled
                        ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                        : 'bg-[#FAF7F0] text-[#1B2B20] hover:bg-[#EFE9DB]'
                    }`}
                  >
                    {sambaSoundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{sambaSoundEnabled ? 'Aquarela Audio On' : 'Enable Aquarela Audio'}</span>
                  </button>
                </div>

                <div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${
                    rioCityPackages.length === 4 || rioCityPackages.length === 2
                      ? 'lg:grid-cols-2'
                      : 'lg:grid-cols-3'
                  }`}
                >
                  {rioCityPackages.map((pkg, idx) => {
                    const isHovered = hoveredPackageId === pkg.id;
                    return (
                      <article
                        key={pkg.id}
                        onMouseEnter={() => handlePackageCardEnter(pkg.id)}
                        onMouseLeave={() => handlePackageCardLeave(pkg.id)}
                        onFocus={() => handlePackageCardEnter(pkg.id)}
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                            handlePackageCardLeave(pkg.id);
                          }
                        }}
                        className={`relative p-4 sm:p-6 border-[1.5px] border-[#1B2B20] flex flex-col justify-between transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#1B2B20] ${
                          selectedPackageId === pkg.id
                            ? 'bg-[#FAF7F0] ring-1 ring-[#164E36]'
                            : isHovered
                              ? 'bg-[#FAF7F0]'
                              : 'bg-white'
                        } ${rioCityPackages.length === 3 && idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                      >
                        <FloatingSambaNotes active={isHovered} />

                        <div className="relative z-10">
                          <div className="flex items-center justify-between gap-3 font-mono text-[11px] pb-3 border-b border-[#1B2B20]/20">
                            <span className="font-bold text-[#B84724] tabular-nums shrink-0">
                              {pkg.code} · {pkg.durationDays} DAYS
                            </span>
                            <span className="text-[#1B2B20]/75 truncate min-w-0 text-right">
                              {isHovered
                                ? sambaSoundEnabled
                                  ? 'Playing Aquarela do Brasil'
                                  : 'Aquarela do Brasil Ready'
                                : pkg.route}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-2xl font-bold text-[#1B2B20] leading-tight">
                            {pkg.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#1B2B20]/85 leading-relaxed">
                            {pkg.summary}
                          </p>

                          <ul className="mt-4 space-y-2 text-xs text-[#1B2B20]/85">
                            {pkg.inclusions.map((inc) => (
                              <li key={inc} className="flex items-start gap-2">
                                <span className="font-mono text-[#B84724] font-bold shrink-0" aria-hidden="true">
                                  —
                                </span>
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="relative z-10 mt-6 pt-4 border-t border-[#1B2B20]/20 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#1B2B20]/70">
                              Per traveler
                            </span>
                            <span className="font-mono text-2xl font-bold text-[#164E36] tabular-nums">
                              {formatPrice(pkg.priceUsd, pkg.priceBrl)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => scrollToBooking(pkg.id)}
                            className={`px-4 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36] ${
                              selectedPackageId === pkg.id
                                ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                                : 'bg-white text-[#1B2B20] hover:bg-[#EFE9DB]'
                            }`}
                          >
                            {selectedPackageId === pkg.id ? 'Selected' : 'Select'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Regional Brazil Expeditions: Bahia by Train & Primary Amazon */}
          {filteredPackages.some((pkg) => Boolean(pkg.image)) && (
            <div className={filteredPackages.some((pkg) => !pkg.image) ? 'mt-12 pt-10 border-t-[1.5px] border-[#1B2B20]' : ''}>
              <div className="mb-6">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-1">
                  Regional Brazil Expeditions
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
                  Beyond Rio: Bahia by Train &amp; Primary Amazon Rainforest
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPackages
                  .filter((pkg) => Boolean(pkg.image))
                  .map((pkg) => {
                    const isHovered = hoveredPackageId === pkg.id;
                    return (
                      <article
                        key={pkg.id}
                        onMouseEnter={() => handlePackageCardEnter(pkg.id)}
                        onMouseLeave={() => handlePackageCardLeave(pkg.id)}
                        onFocus={() => handlePackageCardEnter(pkg.id)}
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                            handlePackageCardLeave(pkg.id);
                          }
                        }}
                        className={`relative border-[1.5px] border-[#1B2B20] flex flex-col justify-between transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#1B2B20] ${
                          selectedPackageId === pkg.id
                            ? 'bg-[#FAF7F0] ring-1 ring-[#164E36]'
                            : isHovered
                              ? 'bg-[#FAF7F0]'
                              : 'bg-white'
                        }`}
                      >
                        <FloatingSambaNotes active={isHovered} />
                        <div className="relative z-10">
                        <div className="p-4 sm:p-5 pb-0">
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DB] border border-[#1B2B20]">
                            <ResilientImage
                              src={pkg.image || ''}
                              fallbackSrc={pkg.imageFallback}
                              alt={pkg.imageAlt || pkg.title}
                              aspectClassName="aspect-[16/10]"
                              className="w-full h-full object-cover"
                              fallbackTitle={pkg.title}
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3">
                              <p className="font-mono text-[11px] font-bold text-[#DDAA33]">
                                {pkg.transportMode}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 sm:p-6">
                          <div className="flex items-center justify-between gap-3 font-mono text-[11px] pb-3 border-b border-[#1B2B20]/20">
                            <span className="font-bold text-[#B84724] tabular-nums shrink-0">
                              {pkg.code} · {pkg.durationDays} DAYS
                            </span>
                            <span className="text-[#1B2B20]/75 truncate min-w-0 text-right">{pkg.route}</span>
                          </div>

                          {pkg.catchphrase && (
                            <p className="mt-4 text-xs font-semibold italic text-[#164E36]">
                              {pkg.catchphrase}
                            </p>
                          )}

                          <h4 className="mt-1.5 font-display text-2xl md:text-3xl font-bold text-[#1B2B20] leading-tight">
                            {pkg.title}
                          </h4>
                          <p className="mt-2.5 text-sm text-[#1B2B20]/85 leading-relaxed">
                            {pkg.summary}
                          </p>

                          <ul className="mt-4 space-y-2 text-sm text-[#1B2B20]/85">
                            {pkg.inclusions.map((inc) => (
                              <li key={inc} className="flex items-start gap-2.5">
                                <Check
                                  className="w-4 h-4 text-[#164E36] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>

                          {pkg.transportImage && (
                            <div className="mt-5 pt-4 border-t border-[#1B2B20]/15 grid sm:grid-cols-12 gap-4 items-center">
                              <div className="sm:col-span-5 overflow-hidden border border-[#1B2B20] bg-[#EFE9DB] aspect-[16/10]">
                                <ResilientImage
                                  src={pkg.transportImage}
                                  fallbackSrc={pkg.transportImageFallback}
                                  alt={pkg.transportImageAlt || pkg.transportMode || pkg.title}
                                  aspectClassName="aspect-[16/10]"
                                  className="w-full h-full object-cover"
                                  fallbackTitle="Bahia Passenger Train"
                                />
                              </div>
                              <div className="sm:col-span-7">
                                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#164E36]">
                                  Route &amp; Transport · 1944 Heritage Rail
                                </p>
                                <p className="mt-1 text-xs text-[#1B2B20]/80 leading-relaxed">
                                  Travel to Bahia by vintage passenger train—the exact scenic rail journey Ze remembers fondly from 1944.
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="relative z-10 px-4 sm:px-6 py-4 bg-[#EFE9DB] border-t border-[#1B2B20]/20 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#1B2B20]/70">
                            Per traveler
                          </span>
                          <span className="font-mono text-2xl font-bold text-[#164E36] tabular-nums">
                            {formatPrice(pkg.priceUsd, pkg.priceBrl)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => scrollToBooking(pkg.id)}
                          className={`px-4 sm:px-5 py-2.5 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider border-[1.5px] border-[#1B2B20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36] ${
                            selectedPackageId === pkg.id
                              ? 'bg-[#164E36] text-white hover:bg-[#103A28]'
                              : 'bg-white text-[#1B2B20] hover:bg-[#FAF7F0]'
                          }`}
                        >
                          {selectedPackageId === pkg.id ? 'Selected' : 'Select Package'}
                        </button>
                      </div>
                    </article>
                    );
                  })}
              </div>
            </div>
          )}
        </section>

        {/* Section 2: Jose Ze Carioca Full Bio & Dapper Profile */}
        <ZeBioSection
          onPlanWithZe={() => scrollToBooking()}
          onPlanWithXurupita={() => scrollToBooking('vila-xurupita-crew')}
          partyCounts={partyCounts}
          onAddCrewToParty={handleAddCrewToParty}
          selectedTourGuide={selectedTourGuide}
          onSelectTourGuide={setSelectedTourGuide}
        />

        {/* Section 2B: Senhor Rocha Vaz Business Associate & Comic Conglomerate */}
        <RochaVazSection
          currency={currency}
          selectedBusinessId={selectedRochaVazBusinessId}
          onSelectBusiness={setSelectedRochaVazBusinessId}
          onApplyBusinessToBooking={(id) => {
            setSelectedRochaVazBusinessId(id);
            scrollToBooking();
          }}
          partyCounts={partyCounts}
          onAddRochaVazToParty={handleAddRochaVazToParty}
          onAskZeAboutRochaVaz={handleAskZeAboutRochaVaz}
        />

        {/* Section 3: 1940s Historic Hotels & Payment Desk */}
        <HotelsSection
          currency={currency}
          onCurrencyChange={setCurrency}
          selectedHotelId={selectedHotelId}
          onSelectHotel={setSelectedHotelId}
          nights={hotelNights}
          onNightsChange={setHotelNights}
          paymentMethodId={paymentMethodId}
          onSelectPaymentMethod={setPaymentMethodId}
          onApplyToBooking={() => scrollToBooking()}
        />

        {/* Section 4: Friendly Squawkers & Natural Beauty */}
        <section id="wildlife" className="py-16 md:py-20 bg-[#EFE9DB] border-y-[1.5px] border-[#1B2B20]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 border-[1.5px] border-[#1B2B20] bg-white items-stretch">
              <div className="lg:col-span-6 p-4 sm:p-6 flex flex-col gap-4 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#1B2B20]">
                <div className="relative flex-1 overflow-hidden border border-[#1B2B20] bg-[#FAF7F0] min-h-[240px] sm:min-h-[280px]">
                  <ResilientImage
                    src={activeBird.image}
                    alt={activeBird.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    className="w-full h-full object-cover"
                    fallbackTitle={activeBird.name}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 sm:px-5 py-4">
                    <p className="font-display text-lg font-bold text-white">
                      {activeBird.name}
                    </p>
                    <p className="font-mono text-xs text-[#DDAA33]">
                      {activeBird.sanctuary} · Best spotted {activeBird.bestHours}
                    </p>
                  </div>
                </div>

                {/* Clickable Bird Photo Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" aria-label="Select bird photograph">
                  {BIRD_SPECIES.map((bird) => {
                    const isSelected = bird.id === activeBird.id;
                    return (
                      <button
                        key={bird.id}
                        type="button"
                        onClick={() => setActiveBirdId(bird.id)}
                        aria-label={`View ${bird.name}`}
                        aria-pressed={isSelected}
                        className={`group text-left overflow-hidden border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                          isSelected
                            ? 'border-[#164E36] ring-1 ring-[#164E36] bg-[#FAF7F0]'
                            : 'border-[#1B2B20]/40 bg-white opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DB]">
                          <ResilientImage
                            src={bird.image}
                            alt={bird.imageAlt}
                            aspectClassName="aspect-[4/3]"
                            className="w-full h-full object-cover"
                            fallbackTitle={bird.shortLabel}
                          />
                        </div>
                        <span className="block px-2 py-1.5 font-mono text-[10px] font-bold text-[#1B2B20] truncate">
                          {bird.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 p-4 sm:p-6 md:p-8 flex flex-col justify-between bg-[#FAF7F0]">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
                    04 · Natural Beauty &amp; Birdlife
                  </p>
                  <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance]">
                    Friendly squawkers all year round
                  </h2>
                  <p className="mt-4 text-base text-[#1B2B20]/85 leading-relaxed">
                    Do you fancy the natural beauty? Have no fear, Rio is no stranger to friendly squawkers{' '}
                    <em className="italic font-semibold text-[#1B2B20]">all year round</em>. We have birds of all strides from parrots, toucans, and yours truly,{' '}
                    <strong className="font-semibold text-[#1B2B20]">Ze Carioca!</strong>
                  </p>
                </div>

                {/* Interactive Field Guide Switcher */}
                <div className="mt-8 bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-6">
                  <div
                    role="tablist"
                    aria-label="Rio birdlife sanctuaries"
                    className="flex flex-wrap gap-1.5 pb-4 border-b border-[#1B2B20]/20"
                  >
                    {BIRD_SPECIES.map((bird) => (
                      <button
                        key={bird.id}
                        role="tab"
                        aria-selected={activeBird.id === bird.id}
                        type="button"
                        onClick={() => setActiveBirdId(bird.id)}
                        className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36] ${
                          activeBird.id === bird.id
                            ? 'bg-[#164E36] text-white'
                            : 'bg-[#FAF7F0] text-[#1B2B20] hover:bg-[#EFE9DB]'
                        }`}
                      >
                        {bird.shortLabel}
                      </button>
                    ))}
                  </div>

                  <div className="pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#1B2B20]/75">
                      <span className="italic">{activeBird.localName}</span>
                      <span className="font-mono font-bold text-[#164E36] tabular-nums">
                        {activeBird.sanctuary} · {activeBird.bestHours}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-[#1B2B20]/85 leading-relaxed">
                      {activeBird.description}
                    </p>
                    <p className="mt-3 pt-3 border-t border-dashed border-[#1B2B20]/20 text-xs text-[#1B2B20]/80">
                      <strong className="font-semibold text-[#B84724]">Field tip:</strong>{' '}
                      {activeBird.spottingTip}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: The Three Caballeros Mexico Wing */}
        <MexicoSection
          selectedMexicoId={selectedMexicoId}
          onSelectMexicoDestination={handleSelectMexicoDestination}
          selectedFlightId={selectedMexicoFlightId}
          onSelectFlightId={(id) => {
            setSelectedMexicoFlightId(id);
            setBookingMexicoFlightId(id);
          }}
          selectedCabinId={selectedMexicoCabinId}
          onSelectCabinId={setSelectedMexicoCabinId}
          includeCheckedBag={includeMexicoCheckedBag}
          onToggleCheckedBag={() => setIncludeMexicoCheckedBag((prev) => !prev)}
          onApplyFlightToBooking={handleApplyFlightToBooking}
          selectedDuckburgGuest={selectedDuckburgGuest}
          onSelectDuckburgGuest={handleSelectDuckburgGuest}
          travelers={travelers}
          selectedYucatanLodgeId={selectedYucatanLodgeId}
          onSelectYucatanLodge={setSelectedYucatanLodgeId}
          yucatanNights={yucatanNights}
          onYucatanNightsChange={setYucatanNights}
          selectedYucatanActivityIds={selectedYucatanActivityIds}
          onToggleYucatanActivity={handleToggleYucatanActivity}
          selectedBirdFeeIds={selectedBirdFeeIds}
          onToggleBirdFee={handleToggleBirdFee}
          onSelectAllBirdFees={handleSelectAllBirdFees}
          onResetBirdFees={handleResetBirdFees}
          selectedMexicoHotelId={selectedMexicoHotelId}
          onSelectMexicoHotel={setSelectedMexicoHotelId}
          mexicoHotelNights={mexicoHotelNights}
          onMexicoHotelNightsChange={setMexicoHotelNights}
          mexicoPaymentMethodId={mexicoPaymentMethodId}
          onSelectMexicoPaymentMethod={setMexicoPaymentMethodId}
          onApplyMexicoHotelToBooking={handleApplyMexicoHotelToBooking}
        />

        {/* Section 6: Packing List & Traveler Proof */}
        <section id="packing-list" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20 border-t-[1.5px] border-[#1B2B20]">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B84724] mb-2">
              06 · Duckburg Departure Prep
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1B2B20] leading-[0.95] tracking-tight [text-wrap:balance]">
              Pack light, dance late, bring plenty of cash
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0">
              <PackingChecklist
                items={packingItems}
                onItemsChange={setPackingItems}
              />
            </div>

            <div className="lg:col-span-5 space-y-6 min-w-0">
              <div className="bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-7">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B84724] mb-4">
                  Traveler Notes from Duckburg &amp; Beyond
                </p>

                <div className="divide-y divide-[#1B2B20]/15">
                  {TESTIMONIALS.map((item) => (
                    <blockquote key={item.id} className="py-5 first:pt-0 last:pb-0">
                      <p className="text-sm text-[#1B2B20]/85 leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <footer className="mt-3 font-mono text-[11px] text-[#1B2B20]/70">
                        <strong className="font-bold text-[#1B2B20]">
                          {item.name}
                        </strong>{' '}
                        · {item.role}, {item.origin} · {item.tripTaken}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>

              <div className="bg-[#EFE9DB] border-[1.5px] border-[#1B2B20] p-4 sm:p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#164E36] mb-1.5">
                  Official Agency Notice
                </p>
                <p className="text-sm italic text-[#1B2B20]/90 leading-relaxed">
                  *Disclaimer: Return tickets to Duckburg are not guaranteed if the Samba party is too good.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Interactive Booking Section */}
        <BookingSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          selectedHotelId={selectedHotelId}
          onSelectHotel={setSelectedHotelId}
          hotelNights={hotelNights}
          paymentMethodId={paymentMethodId}
          onSelectPaymentMethod={setPaymentMethodId}
          selectedMexicoId={selectedMexicoId}
          onSelectMexico={setSelectedMexicoId}
          partyCounts={partyCounts}
          onPartyCountsChange={handlePartyCountsChange}
          selectedTourGuide={selectedTourGuide}
          onSelectTourGuide={setSelectedTourGuide}
          selectedRochaVazBusinessId={selectedRochaVazBusinessId}
          onSelectRochaVazBusiness={setSelectedRochaVazBusinessId}
          selectedYucatanLodgeId={selectedYucatanLodgeId}
          onSelectYucatanLodge={setSelectedYucatanLodgeId}
          yucatanNights={yucatanNights}
          selectedYucatanActivityIds={selectedYucatanActivityIds}
          selectedMexicoHotelId={selectedMexicoHotelId}
          onSelectMexicoHotel={setSelectedMexicoHotelId}
          mexicoHotelNights={mexicoHotelNights}
          mexicoPaymentMethodId={mexicoPaymentMethodId}
          onSelectMexicoPaymentMethod={setMexicoPaymentMethodId}
          selectedBirdFeeIds={selectedBirdFeeIds}
          selectedMexicoFlightId={bookingMexicoFlightId}
          onSelectMexicoFlight={(id) => {
            setBookingMexicoFlightId(id);
            if (id) setSelectedMexicoFlightId(id);
          }}
          selectedMexicoCabinId={selectedMexicoCabinId}
          onSelectMexicoCabin={setSelectedMexicoCabinId}
          includeMexicoCheckedBag={includeMexicoCheckedBag}
          onToggleMexicoCheckedBag={() => setIncludeMexicoCheckedBag((prev) => !prev)}
          travelers={travelers}
          currency={currency}
          nameInputRef={nameInputRef}
          isDriveConnected={Boolean(driveToken && !needsDriveAuth)}
          isDriveSigningIn={isDriveSigningIn}
          onDriveSignIn={handleDriveSignIn}
          onSaveReceiptToDrive={handleSaveReceiptToDrive}
        />

        {/* Section 8: Google Drive Travel Vault */}
        <GoogleDriveSection
          driveUser={driveUser}
          driveToken={driveToken}
          needsAuth={needsDriveAuth}
          isSigningIn={isDriveSigningIn}
          authError={driveAuthError}
          onSignIn={handleDriveSignIn}
          onSignOut={handleDriveSignOut}
          onSessionExpired={handleDriveSessionExpired}
          tripSnapshot={tripSnapshot}
          externalSavedNotice={externalDriveNotice}
        />
      </main>

      {/* Broadsheet Dark Ink Footer */}
      <footer className="bg-[#1B2B20] text-[#F8F5EE] border-t-2 border-[#1B2B20] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#DDAA33]">
              Ze Carioca Traveling Agency — Av. Atlantica 1942, Copacabana, Rio de Janeiro
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#EFE9DB]/75 uppercase tracking-wider">
              Three Caballeros Charter Desk · LATAM Brasil Carrier · GIG &amp; DBK Terminals
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#EFE9DB]/80">
            <a href="#experiences" className="hover:text-[#DDAA33] whitespace-nowrap">
              Experiences
            </a>
            <a href="#ze-bio" className="hover:text-[#DDAA33] whitespace-nowrap">
              Ze&rsquo;s Bio
            </a>
            <a href="#rocha-vaz" className="hover:text-[#DDAA33] whitespace-nowrap">
              Rocha Vaz Corp
            </a>
            <a href="#hotels" className="hover:text-[#DDAA33] whitespace-nowrap">
              1940s Hotels
            </a>
            <a href="#wildlife" className="hover:text-[#DDAA33] whitespace-nowrap">
              Wildlife
            </a>
            <a href="#mexico" className="hover:text-[#DDAA33] whitespace-nowrap">
              Mexico
            </a>
            <a href="#packing-list" className="hover:text-[#DDAA33] whitespace-nowrap">
              Packing List
            </a>
            <a href="#book" className="hover:text-[#DDAA33] whitespace-nowrap">
              Book Trip
            </a>
            <a href="#drive-vault" className="hover:text-[#DDAA33] whitespace-nowrap">
              Drive Vault
            </a>
          </div>
        </div>
      </footer>

      <ZeChatWidget
        isOpen={isZeChatOpen}
        onOpenChange={setIsZeChatOpen}
        queuedPrompt={queuedChatPrompt}
        onClearQueuedPrompt={() => setQueuedChatPrompt(null)}
        tripContext={{
          currency,
          activePackageTitle:
            selectedPackageId === ''
              ? 'Pure Mexico Only'
              : (RIO_PACKAGES.find((p) => p.id === selectedPackageId) || RIO_PACKAGES[0])
                  .title,
          activeHotelName:
            (
              RIO_HOTELS_1940S.find((h) => h.id === selectedHotelId) ||
              RIO_HOTELS_1940S[0]
            ).name,
          activeMexicoTitle:
            MEXICO_DESTINATIONS.find((d) => d.id === selectedMexicoId)?.title ||
            'Not added',
          selectedTourGuideLabel: (
            TOUR_GUIDE_OPTIONS.find((g) => g.id === selectedTourGuide) ||
            TOUR_GUIDE_OPTIONS[3]
          ).shortLabel,
          partySummary:
            PARTY_CHARACTER_RULES.filter((r) => (partyCounts[r.id] || 0) > 0)
              .map((r) => `${partyCounts[r.id]}x ${r.shortLabel}`)
              .join(' + ') || '1x Donald',
          selectedRochaVazEnterprise:
            selectedRochaVazBusinessId === 'none'
              ? 'None selected'
              : (
                  ROCHA_VAZ_BUSINESSES.find(
                    (b) => b.id === selectedRochaVazBusinessId
                  ) || ROCHA_VAZ_BUSINESSES[0]
                ).name,
        }}
      />
    </div>
  );
}
