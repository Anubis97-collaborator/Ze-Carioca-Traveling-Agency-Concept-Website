import { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { ArrowRight, Check } from 'lucide-react';
import {
  AGENCY_IMAGES,
  BIRD_SPECIES,
  DEFAULT_MEXICO_BIRD_FEE_IDS,
  DEFAULT_PACKING_ITEMS,
  DEFAULT_YUCATAN_ACTIVITY_IDS,
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_BIRD_SURCHARGES,
  MEXICO_DESTINATIONS,
  MEXICO_HOTELS_1940S,
  MexicoPaymentMethodId,
  PackageCategory,
  PackingItem,
  PaymentMethodId,
  RIO_HOTELS_1940S,
  RIO_PACKAGES,
  TESTIMONIALS,
  YUCATAN_ACTIVITIES,
  YUCATAN_LODGES,
} from './data/travelData';
import { TopBar } from './components/TopBar';
import { ResilientImage } from './components/ResilientImage';
import { PackingChecklist } from './components/PackingChecklist';
import { BookingSection } from './components/BookingSection';
import { ZeBioSection } from './components/ZeBioSection';
import { HotelsSection } from './components/HotelsSection';
import { MexicoSection } from './components/MexicoSection';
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
  const [travelers, setTravelers] = useState<number>(2);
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
    if (profile) {
      setTravelers(profile.recommendedPartySize);
    }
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
      activeMexico
        ? `MEXICO LEG: [${activeMexico.wingLabel}] ${activeMexico.title} (${activeMexico.durationDays}d)`
        : 'MEXICO LEG: Not added',
      activeMexico && activeMexico.category === 'yucatan-mayan'
        ? `YUCATAN LODGE: ${yucatanLodge.name} (${yucatanNights} nights · $${yucatanLodge.nightlyUsd}/N)`
        : activeMexico
        ? `CDMX 1940s HOTEL: ${cdmxHotel.name} (${mexicoHotelNights} nights · 0% Jose reception fee)`
        : '',
      activeMexico && activeMexico.category === 'yucatan-mayan'
        ? `YUCATAN ACTIVITIES (${yucatanActs.length}): ${
            yucatanActs.map((a) => `${a.title} (+$${a.priceUsd})`).join('; ') || 'None'
          }`
        : '',
      `TRAVELER PRICING TIER: ${guestProfile.name} (${guestProfile.zeMarkupLabel})`,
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
    currency,
    hotelNights,
    mexicoHotelNights,
    packingItems,
    selectedBirdFeeIds,
    selectedDuckburgGuest,
    selectedHotelId,
    selectedMexicoHotelId,
    selectedMexicoId,
    selectedPackageId,
    selectedYucatanActivityIds,
    selectedYucatanLodgeId,
    travelers,
    yucatanNights,
  ]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#13221C]">
      <TopBar onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-14 md:pt-16 md:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-medium text-[#0E6F4E] mb-4">
                  Rio de Janeiro · Copacabana · Tijuca Rainforest
                </p>
                <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#13221C] [text-wrap:balance]">
                  Samba in Rio
                </h1>
                <p className="mt-6 text-lg text-[#354A40] leading-relaxed max-w-xl">
                  Have you ever been to Rio? Would you like to know the Samba? Come and see Rio de Janeiro, Brazil for the{' '}
                  <em className="italic font-medium text-[#13221C]">best prices</em> under the sun—only at{' '}
                  <strong className="font-semibold text-[#13221C]">Ze Carioca Traveling Agency</strong>.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E7E1] flex flex-wrap items-center gap-5">
                <a
                  href="#experiences"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0E6F4E] hover:bg-[#0A593E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E]"
                >
                  Explore Rio Packages
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#packing-list"
                  className="py-2 text-sm font-semibold text-[#13221C] hover:text-[#0E6F4E] underline underline-offset-4 decoration-[#C4CEC6] hover:decoration-[#0E6F4E] transition-colors whitespace-nowrap shrink-0"
                >
                  View Duckburg Packing List
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 rounded-xl overflow-hidden border border-[#E2E7E1] bg-[#E9EEEA] min-h-[280px] lg:min-h-[420px]">
                <ResilientImage
                  src={AGENCY_IMAGES.heroCopacabana}
                  alt="Rio de Janeiro Copacabana Beach promenade and Sugarloaf Mountain at golden hour"
                  aspectClassName="aspect-[16/9]"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle="Copacabana Promenade · Rio de Janeiro"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 md:p-6">
                  <p className="text-xs font-medium text-white/85">
                    Copacabana Boardwalk · Guanabara Bay · Year-Round Departures
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column Agency Highlights Strip */}
          <div className="mt-12 pt-8 border-t border-[#E2E7E1] grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-mono text-2xl font-medium text-[#13221C] tabular-nums">
                12h 40m
              </p>
              <p className="mt-1 text-sm text-[#4B5B53]">
                Direct aerial approach from Duckburg via LATAM Brasil
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#13221C] tabular-nums">
                28°C
              </p>
              <p className="mt-1 text-sm text-[#4B5B53]">
                Sunlit Copacabana breeze and year-round beach weather
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#13221C] tabular-nums">
                100%
              </p>
              <p className="mt-1 text-sm text-[#4B5B53]">
                Live Samba nights and neighborhood acoustic jams
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#0E6F4E] tabular-nums">
                0
              </p>
              <p className="mt-1 text-sm text-[#4B5B53]">
                Uncle Scrooge dimes accepted (plenty of cash recommended)
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6">
          <div className="copacabana-wave-divider" aria-hidden="true" />
        </div>

        {/* Section 2: Curated Packages, Aerial Approach & Ze Carioca Host */}
        <section id="experiences" className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0E6F4E] mb-2">
                01. Curated Brazilian Escapes
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
                Best prices under the sun, planned with zero stress
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter segmented buttons */}
              <div
                role="group"
                aria-label="Filter Rio packages"
                className="flex items-center gap-1 p-1 bg-[#F2F4F1] border border-[#E2E7E1] rounded-lg"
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
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] ${
                      selectedCategory === tab.id
                        ? 'bg-white text-[#13221C] shadow-sm'
                        : 'text-[#4B5B53] hover:text-[#13221C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Currency switcher in section toolbar */}
              <div
                role="group"
                aria-label="Display currency"
                className="flex items-center gap-1 p-1 bg-[#F2F4F1] border border-[#E2E7E1] rounded-lg"
              >
                {(['USD', 'BRL'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setCurrency(unit)}
                    className={`px-3 py-1.5 font-mono text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] ${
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
          </div>

          {/* Asymmetric Bento: Aerial Approach + Ze Carioca Concierge Portrait */}
          <div className="grid lg:grid-cols-12 gap-8 mb-12 items-stretch">
            <div className="lg:col-span-8 bg-white border border-[#E2E7E1] rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9EEEA]">
                <ResilientImage
                  src={AGENCY_IMAGES.aerialApproach}
                  alt="On Approach to Rio from the air by LATAM Brasil over Guanabara Bay"
                  aspectClassName="aspect-[16/10]"
                  className="w-full h-full object-cover"
                  fallbackTitle="On Approach to Rio by LATAM Brasil"
                />
              </div>
              <div className="p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2E7E1]">
                <div>
                  <p className="text-xs text-[#4B5B53] mb-1">
                    Flight Approach · LATAM Brasil · Window Seat Included
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#13221C]">
                    On Approach to Rio from the air
                  </h3>
                </div>
                <span className="font-mono text-sm font-medium text-[#0E6F4E] tabular-nums whitespace-nowrap shrink-0">
                  GIG Terminal · 20 min to Beach
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-[#E2E7E1] rounded-xl p-6 md:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#0E6F4E] mb-2">
                  Duckburg Charter Desk
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#13221C] leading-snug">
                  Hosted personally by Ze Carioca
                </h3>
                <p className="mt-3 text-sm text-[#4B5B53] leading-relaxed">
                  Born in Rio de Janeiro on August 24, 1942, Ze coordinates every transfer from Galeao International Airport directly to Copacabana.
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E2E7E1] space-y-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#4B5B53]">Carrier</dt>
                    <dd className="font-medium text-[#13221C]">LATAM Brasil</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#4B5B53]">Departure Hub</dt>
                    <dd className="font-mono text-[#13221C] tabular-nums">Duckburg (DBK)</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#4B5B53]">Arrival Gate</dt>
                    <dd className="font-mono text-[#13221C] tabular-nums">Rio (GIG)</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E7E1]">
                <a
                  href="#ze-bio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6F4E] hover:text-[#0A593E] underline underline-offset-4 decoration-[#0E6F4E]/40 hover:decoration-[#0E6F4E] transition-colors whitespace-nowrap"
                >
                  Read Ze Carioca&rsquo;s Full Bio
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Rio City Packages */}
          {filteredPackages.some((pkg) => !pkg.image) && (
            <div className="grid md:grid-cols-3 gap-6">
              {filteredPackages
                .filter((pkg) => !pkg.image)
                .map((pkg) => (
                  <article
                    key={pkg.id}
                    className="bg-white border border-[#E2E7E1] rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-[#0E6F4E]/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#4B5B53] pb-4 border-b border-[#E2E7E1]">
                        <span className="font-mono font-medium text-[#13221C] tabular-nums">
                          {pkg.code} · {pkg.durationDays} Days
                        </span>
                        <span className="truncate">{pkg.route}</span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-semibold text-[#13221C] leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4B5B53] leading-relaxed">
                        {pkg.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#354A40]">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#0E6F4E] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E2E7E1] flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-[#4B5B53]">Per traveler</span>
                        <span className="font-mono text-2xl font-semibold text-[#13221C] tabular-nums">
                          {formatPrice(pkg.priceUsd, pkg.priceBrl)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => scrollToBooking(pkg.id)}
                        className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E] ${
                          selectedPackageId === pkg.id
                            ? 'bg-[#0E6F4E] text-white hover:bg-[#0A593E]'
                            : 'bg-[#F2F4F1] text-[#13221C] hover:bg-[#E2E7E1]'
                        }`}
                      >
                        {selectedPackageId === pkg.id ? 'Selected' : 'Select Package'}
                      </button>
                    </div>
                  </article>
                ))}
            </div>
          )}

          {/* Regional Brazil Expeditions: Bahia by Train & Primary Amazon */}
          {filteredPackages.some((pkg) => Boolean(pkg.image)) && (
            <div className={filteredPackages.some((pkg) => !pkg.image) ? 'mt-12 pt-10 border-t border-[#E2E7E1]' : ''}>
              <div className="mb-6">
                <p className="text-xs font-medium text-[#0E6F4E] mb-1">
                  Regional Brazil Expeditions
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#13221C]">
                  Beyond Rio: Bahia by Train &amp; Primary Amazon Rainforest
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {filteredPackages
                  .filter((pkg) => Boolean(pkg.image))
                  .map((pkg) => (
                    <article
                      key={pkg.id}
                      className="bg-white border border-[#E2E7E1] rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0E6F4E]/50"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9EEEA] border-b border-[#E2E7E1]">
                          <ResilientImage
                            src={pkg.image || ''}
                            fallbackSrc={pkg.imageFallback}
                            alt={pkg.imageAlt || pkg.title}
                            aspectClassName="aspect-[16/10]"
                            className="w-full h-full object-cover"
                            fallbackTitle={pkg.title}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 py-3.5">
                            <p className="font-mono text-xs text-white/90">
                              {pkg.transportMode}
                            </p>
                          </div>
                        </div>

                        <div className="p-6 md:p-7">
                          <div className="flex items-center justify-between gap-3 text-xs text-[#4B5B53] pb-3 border-b border-[#E2E7E1]">
                            <span className="font-mono font-medium text-[#13221C] tabular-nums">
                              {pkg.code} · {pkg.durationDays} Days
                            </span>
                            <span className="truncate">{pkg.route}</span>
                          </div>

                          {pkg.catchphrase && (
                            <p className="mt-4 text-xs font-medium italic text-[#0E6F4E]">
                              {pkg.catchphrase}
                            </p>
                          )}

                          <h4 className="mt-2 font-display text-2xl font-semibold text-[#13221C] leading-snug">
                            {pkg.title}
                          </h4>
                          <p className="mt-2.5 text-sm text-[#4B5B53] leading-relaxed">
                            {pkg.summary}
                          </p>

                          <ul className="mt-5 space-y-2.5 text-sm text-[#354A40]">
                            {pkg.inclusions.map((inc) => (
                              <li key={inc} className="flex items-start gap-2.5">
                                <Check
                                  className="w-4 h-4 text-[#0E6F4E] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>

                          {pkg.transportImage && (
                            <div className="mt-6 pt-5 border-t border-[#E2E7E1] grid sm:grid-cols-12 gap-4 items-center">
                              <div className="sm:col-span-5 rounded-lg overflow-hidden border border-[#E2E7E1] bg-[#E9EEEA] aspect-[16/10]">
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
                                <p className="text-xs font-medium text-[#0E6F4E]">
                                  Route &amp; Transport · 1944 Heritage Rail
                                </p>
                                <p className="mt-1 text-xs text-[#4B5B53] leading-relaxed">
                                  Travel to Bahia by vintage passenger train—the exact scenic rail journey Ze remembers fondly from 1944.
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-6 md:px-7 py-5 bg-[#FAF9F6] border-t border-[#E2E7E1] flex items-center justify-between gap-4">
                        <div>
                          <span className="block text-xs text-[#4B5B53]">Per traveler</span>
                          <span className="font-mono text-2xl font-semibold text-[#13221C] tabular-nums">
                            {formatPrice(pkg.priceUsd, pkg.priceBrl)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => scrollToBooking(pkg.id)}
                          className={`px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E6F4E] ${
                            selectedPackageId === pkg.id
                              ? 'bg-[#0E6F4E] text-white hover:bg-[#0A593E]'
                              : 'bg-[#13221C] text-white hover:bg-[#243930]'
                          }`}
                        >
                          {selectedPackageId === pkg.id ? 'Selected' : 'Select Package'}
                        </button>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          )}
        </section>

        {/* Section 2: Jose Ze Carioca Full Bio & Dapper Profile */}
        <ZeBioSection onPlanWithZe={() => scrollToBooking()} />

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
        <section id="wildlife" className="py-20 bg-[#F2F4F1] border-y border-[#E2E7E1]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="relative flex-1 rounded-xl overflow-hidden border border-[#E2E7E1] bg-white min-h-[280px]">
                  <ResilientImage
                    src={activeBird.image}
                    alt={activeBird.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    className="w-full h-full object-cover"
                    fallbackTitle={activeBird.name}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 py-4">
                    <p className="text-sm font-semibold text-white">
                      {activeBird.name}
                    </p>
                    <p className="text-xs text-white/80">
                      {activeBird.sanctuary} · Best spotted {activeBird.bestHours}
                    </p>
                  </div>
                </div>

                {/* Clickable Bird Photo Strip */}
                <div className="grid grid-cols-4 gap-3" aria-label="Select bird photograph">
                  {BIRD_SPECIES.map((bird) => {
                    const isSelected = bird.id === activeBird.id;
                    return (
                      <button
                        key={bird.id}
                        type="button"
                        onClick={() => setActiveBirdId(bird.id)}
                        aria-label={`View ${bird.name}`}
                        aria-pressed={isSelected}
                        className={`group text-left rounded-lg overflow-hidden border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] ${
                          isSelected
                            ? 'border-[#0E6F4E] ring-2 ring-[#0E6F4E]/25 bg-white'
                            : 'border-[#E2E7E1] bg-white opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EEEA]">
                          <ResilientImage
                            src={bird.image}
                            alt={bird.imageAlt}
                            aspectClassName="aspect-[4/3]"
                            className="w-full h-full object-cover"
                            fallbackTitle={bird.shortLabel}
                          />
                        </div>
                        <span className="block px-2 py-1.5 text-[11px] font-medium text-[#13221C] truncate">
                          {bird.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between py-1">
                <div>
                  <p className="text-xs font-medium text-[#0E6F4E] mb-2">
                    04. Natural Beauty &amp; Birdlife
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
                    Friendly squawkers all year round
                  </h2>
                  <p className="mt-4 text-base text-[#354A40] leading-relaxed">
                    Do you fancy the natural beauty? Have no fear, Rio is no stranger to friendly squawkers{' '}
                    <em className="italic font-medium text-[#13221C]">all year round</em>. We have birds of all strides from parrots, toucans, and yours truly,{' '}
                    <strong className="font-semibold text-[#13221C]">Ze Carioca!</strong>
                  </p>
                </div>

                {/* Interactive Field Guide Switcher */}
                <div className="mt-8 bg-white border border-[#E2E7E1] rounded-xl p-6">
                  <div
                    role="tablist"
                    aria-label="Rio birdlife sanctuaries"
                    className="flex flex-wrap gap-2 pb-4 border-b border-[#E2E7E1]"
                  >
                    {BIRD_SPECIES.map((bird) => (
                      <button
                        key={bird.id}
                        role="tab"
                        aria-selected={activeBird.id === bird.id}
                        type="button"
                        onClick={() => setActiveBirdId(bird.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] ${
                          activeBird.id === bird.id
                            ? 'bg-[#0E6F4E] text-white'
                            : 'bg-[#F2F4F1] text-[#4B5B53] hover:text-[#13221C]'
                        }`}
                      >
                        {bird.shortLabel}
                      </button>
                    ))}
                  </div>

                  <div className="pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#4B5B53]">
                      <span className="italic">{activeBird.localName}</span>
                      <span className="font-mono text-[#13221C] tabular-nums">
                        {activeBird.sanctuary} · {activeBird.bestHours}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-[#354A40] leading-relaxed">
                      {activeBird.description}
                    </p>
                    <p className="mt-3 text-xs text-[#4B5B53]">
                      <strong className="font-semibold text-[#13221C]">Field tip:</strong>{' '}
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
          selectedDuckburgGuest={selectedDuckburgGuest}
          onSelectDuckburgGuest={handleSelectDuckburgGuest}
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
        <section id="packing-list" className="max-w-7xl mx-auto px-6 py-20 border-t border-[#E2E7E1]">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#0E6F4E] mb-2">
              06. Duckburg Departure Prep
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#13221C] tracking-tight [text-wrap:balance]">
              Pack light, dance late, bring plenty of cash
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <PackingChecklist
                items={packingItems}
                onItemsChange={setPackingItems}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E2E7E1] rounded-xl p-6 md:p-7">
                <p className="text-xs font-medium text-[#4B5B53] mb-4">
                  Traveler Notes from Duckburg & Beyond
                </p>

                <div className="divide-y divide-[#E2E7E1]">
                  {TESTIMONIALS.map((item) => (
                    <blockquote key={item.id} className="py-5 first:pt-0 last:pb-0">
                      <p className="text-sm text-[#354A40] leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <footer className="mt-3 text-xs text-[#4B5B53]">
                        <strong className="font-semibold text-[#13221C]">
                          {item.name}
                        </strong>{' '}
                        · {item.role}, {item.origin} · {item.tripTaken}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>

              <div className="bg-[#FAF9F6] border border-[#D4DCD5] rounded-xl p-6">
                <p className="text-xs font-medium text-[#0E6F4E] mb-1.5">
                  Official Agency Notice
                </p>
                <p className="text-sm italic text-[#354A40] leading-relaxed">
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
          selectedDuckburgGuest={selectedDuckburgGuest}
          onSelectDuckburgGuest={handleSelectDuckburgGuest}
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
          travelers={travelers}
          onTravelersChange={setTravelers}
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

      {/* Quiet Footer */}
      <footer className="bg-[#FAF9F6] border-t border-[#E2E7E1] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-[#13221C]">
              Ze Carioca Traveling Agency
            </p>
            <p className="mt-1 text-xs text-[#4B5B53]">
              Av. Atlantica 1942, Copacabana, Rio de Janeiro · Three Caballeros Desk
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#4B5B53]">
            <a href="#experiences" className="hover:text-[#13221C] whitespace-nowrap">
              Experiences
            </a>
            <a href="#ze-bio" className="hover:text-[#13221C] whitespace-nowrap">
              Ze&rsquo;s Bio
            </a>
            <a href="#hotels" className="hover:text-[#13221C] whitespace-nowrap">
              1940s Hotels
            </a>
            <a href="#wildlife" className="hover:text-[#13221C] whitespace-nowrap">
              Wildlife
            </a>
            <a href="#mexico" className="hover:text-[#13221C] whitespace-nowrap">
              Mexico
            </a>
            <a href="#packing-list" className="hover:text-[#13221C] whitespace-nowrap">
              Packing List
            </a>
            <a href="#book" className="hover:text-[#13221C] whitespace-nowrap">
              Book Trip
            </a>
            <a href="#drive-vault" className="hover:text-[#13221C] whitespace-nowrap">
              Drive Vault
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
