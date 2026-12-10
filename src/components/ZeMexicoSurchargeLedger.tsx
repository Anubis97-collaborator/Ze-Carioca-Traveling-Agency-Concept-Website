import { Calculator, Check, Crown, Feather, HeartHandshake, RotateCcw, Users } from 'lucide-react';
import {
  DEFAULT_MEXICO_BIRD_FEE_IDS,
  DUCKBURG_GUEST_PROFILES,
  DuckburgGuestId,
  MEXICO_BIRD_SURCHARGES,
} from '../data/travelData';

interface ZeMexicoSurchargeLedgerProps {
  mexicoCurrency: 'USD' | 'MXN';
  selectedDuckburgGuest: DuckburgGuestId;
  onSelectDuckburgGuest: (id: DuckburgGuestId) => void;
  selectedBirdFeeIds: string[];
  onToggleBirdFee: (id: string) => void;
  onSelectAllBirdFees: () => void;
  onResetBirdFees: () => void;
  yucatanSampleBaseUsd?: number;
  yucatanSampleBaseMxn?: number;
  yucatanLodgeStayUsd?: number;
  yucatanLodgeStayMxn?: number;
  yucatanActivitiesUsd?: number;
  yucatanActivitiesMxn?: number;
  yucatanLodgeName?: string;
  yucatanNights?: number;
  selectedYucatanActivityCount?: number;
}

export function ZeMexicoSurchargeLedger({
  mexicoCurrency,
  selectedDuckburgGuest,
  onSelectDuckburgGuest,
  selectedBirdFeeIds,
  onToggleBirdFee,
  onSelectAllBirdFees,
  onResetBirdFees,
  yucatanSampleBaseUsd = 890,
  yucatanSampleBaseMxn = 17800,
  yucatanLodgeStayUsd = 700,
  yucatanLodgeStayMxn = 14000,
  yucatanActivitiesUsd = 110,
  yucatanActivitiesMxn = 2200,
  yucatanLodgeName = 'Mayaland Hotel & Jungle Bungalows',
  yucatanNights = 4,
  selectedYucatanActivityCount = 2,
}: ZeMexicoSurchargeLedgerProps) {
  const activeProfile =
    DUCKBURG_GUEST_PROFILES.find((p) => p.id === selectedDuckburgGuest) ||
    DUCKBURG_GUEST_PROFILES[0];

  const womenChildrenProfiles = DUCKBURG_GUEST_PROFILES.filter(
    (p) => p.rateCategory === 'women-children'
  );
  const familyProfiles = DUCKBURG_GUEST_PROFILES.filter(
    (p) => p.rateCategory === 'family'
  );
  const gougeProfiles = DUCKBURG_GUEST_PROFILES.filter(
    (p) => p.rateCategory === 'gouge'
  );

  const partySize = activeProfile.recommendedPartySize;
  const activeBirdFees = MEXICO_BIRD_SURCHARGES.filter((fee) =>
    selectedBirdFeeIds.includes(fee.id)
  );
  const perGuestBirdUsd = activeProfile.birdTariffsWaived
    ? 0
    : activeBirdFees.reduce((sum, fee) => sum + fee.feeUsd, 0);
  const perGuestBirdMxn = activeProfile.birdTariffsWaived
    ? 0
    : activeBirdFees.reduce((sum, fee) => sum + fee.feeMxn, 0);

  const perGuestExclusiveUsd = activeProfile.exclusiveFees.reduce(
    (sum, fee) => sum + fee.feeUsd,
    0
  );
  const perGuestExclusiveMxn = activeProfile.exclusiveFees.reduce(
    (sum, fee) => sum + fee.feeMxn,
    0
  );

  const tourBaseGroupUsd = yucatanSampleBaseUsd * partySize;
  const tourBaseGroupMxn = yucatanSampleBaseMxn * partySize;
  const activitiesGroupUsd = yucatanActivitiesUsd * partySize;
  const activitiesGroupMxn = yucatanActivitiesMxn * partySize;
  const birdGroupUsd = perGuestBirdUsd * partySize;
  const birdGroupMxn = perGuestBirdMxn * partySize;
  const exclusiveGroupUsd = perGuestExclusiveUsd * partySize;
  const exclusiveGroupMxn = perGuestExclusiveMxn * partySize;

  const subtotalBeforeRateUsd =
    tourBaseGroupUsd +
    yucatanLodgeStayUsd +
    activitiesGroupUsd +
    birdGroupUsd +
    exclusiveGroupUsd;
  const subtotalBeforeRateMxn =
    tourBaseGroupMxn +
    yucatanLodgeStayMxn +
    activitiesGroupMxn +
    birdGroupMxn +
    exclusiveGroupMxn;

  const rateAdjustmentUsd = Math.round(
    subtotalBeforeRateUsd * activeProfile.zeMarkupRate
  );
  const rateAdjustmentMxn = Math.round(
    subtotalBeforeRateMxn * activeProfile.zeMarkupRate
  );

  const finalYucatanTotalUsd = subtotalBeforeRateUsd + rateAdjustmentUsd;
  const finalYucatanTotalMxn = subtotalBeforeRateMxn + rateAdjustmentMxn;

  const isDiscount = activeProfile.zeMarkupRate < 0;

  const formatMoney = (usd: number, mxn: number) =>
    mexicoCurrency === 'USD'
      ? `$${Math.abs(usd).toLocaleString('en-US')}`
      : `MX$ ${Math.abs(mxn).toLocaleString('en-US')}`;

  const renderProfileCard = (profile: (typeof DUCKBURG_GUEST_PROFILES)[number]) => {
    const isSelected = profile.id === activeProfile.id;
    const isProfileDiscount = profile.zeMarkupRate < 0;
    const profileExtraUsd = profile.exclusiveFees.reduce(
      (sum, f) => sum + f.feeUsd,
      0
    );
    const profileExtraMxn = profile.exclusiveFees.reduce(
      (sum, f) => sum + f.feeMxn,
      0
    );

    return (
      <button
        key={profile.id}
        type="button"
        role="radio"
        aria-checked={isSelected}
        onClick={() => onSelectDuckburgGuest(profile.id)}
        className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B] ${
          isSelected
            ? 'bg-[#0B421D] border-[#FFD43B] ring-1 ring-[#FFD43B]/40'
            : 'bg-[#0E5225]/70 border-[#2B8548] hover:bg-[#0E5225]'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-white leading-snug">
              {profile.id === 'scrooge' && (
                <Crown className="w-4 h-4 text-[#FFD43B] shrink-0" aria-hidden="true" />
              )}
              {profile.rateCategory === 'women-children' && (
                <HeartHandshake className="w-4 h-4 text-[#6CE095] shrink-0" aria-hidden="true" />
              )}
              {profile.rateCategory === 'family' && (
                <Users className="w-4 h-4 text-[#6CE095] shrink-0" aria-hidden="true" />
              )}
              {profile.name}
            </span>
            <span
              className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                isProfileDiscount ? 'text-[#6CE095]' : 'text-[#FFE066]'
              }`}
            >
              {profile.zeMarkupRate > 0
                ? `+${Math.round(profile.zeMarkupRate * 100)}%`
                : profile.zeMarkupRate < 0
                ? `${Math.round(profile.zeMarkupRate * 100)}%`
                : '0%'}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#C5E8CE]">{profile.subtitle}</p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-white/15 flex items-baseline justify-between gap-2 text-xs">
          <span className="text-[#DDF2E3] truncate">{profile.partyComposition}</span>
          <span
            className={`font-mono font-semibold tabular-nums shrink-0 ${
              isProfileDiscount ? 'text-[#6CE095]' : 'text-[#FFE066]'
            }`}
          >
            {profile.birdTariffsWaived
              ? '$0 gouge'
              : profileExtraUsd > 0
              ? `+${formatMoney(profileExtraUsd, profileExtraMxn)}`
              : '$0 VIP fee'}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="mt-12 bg-[#136930] text-white border border-[#0E5225] rounded-xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/15">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFE066] mb-1.5">
            <Feather className="w-3.5 h-3.5" aria-hidden="true" />
            Duckburg, Women, Kids &amp; Family Pricing · Ze Carioca&rsquo;s Travel Roster
          </p>
          <h4 className="font-display text-2xl font-semibold text-white leading-snug">
            {activeProfile.zeGreeting}
          </h4>
          <p className="mt-2 text-xs md:text-sm text-[#EFF8F1] leading-relaxed">
            Compare special Women &amp; Children discounts for{' '}
            <strong className="font-semibold text-white">Daisy Duck</strong> and{' '}
            <strong className="font-semibold text-white">Huey, Dewey &amp; Louie</strong>, Disney Family Bundles for{' '}
            <strong className="font-semibold text-white">Goofy &amp; Max</strong> or{' '}
            <strong className="font-semibold text-white">Mickey, Minnie, Morty &amp; Ferdie</strong>, alongside Ze&rsquo;s extra gouges for Donald &amp; Scrooge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSelectAllBirdFees}
            className="px-3.5 py-2 text-xs font-semibold text-[#13221C] bg-[#FFD43B] hover:bg-[#FFE066] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Charge All 6 (+{formatMoney(260, 5200)})
          </button>
          <button
            type="button"
            onClick={onResetBirdFees}
            disabled={
              selectedBirdFeeIds.length === DEFAULT_MEXICO_BIRD_FEE_IDS.length &&
              DEFAULT_MEXICO_BIRD_FEE_IDS.every((id) => selectedBirdFeeIds.includes(id))
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0E5225] hover:bg-[#0B421D] disabled:opacity-50 border border-[#2B8548] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Ze&rsquo;s Defaults
          </button>
        </div>
      </div>

      {/* Step 1: Categorized Guest, Women, Kids & Family Selector */}
      <div
        className="mt-6 space-y-5"
        role="radiogroup"
        aria-label="Traveler pricing tiers and family bundles"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6CE095]">
              1A. Women &amp; Children Rates · Daisy Duck (-15%) &amp; Huey, Dewey &amp; Louie (-35%)
            </p>
            <span className="font-mono text-[11px] text-[#DDF2E3]">
              Adult Bird Gouges Waived
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {womenChildrenProfiles.map(renderProfileCard)}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6CE095]">
              1B. Classic Family Bundles · Goofy &amp; Max (-22%) · Mickey, Minnie, Morty &amp; Ferdie (-28%)
            </p>
            <span className="font-mono text-[11px] text-[#DDF2E3]">
              Combined Multi-Guest Family Savings
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {familyProfiles.map(renderProfileCard)}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FFE066]">
              1C. Classic Duckburg Adult Tiers · Donald (+18%), Scrooge (+35%) &amp; Standard
            </p>
            <span className="font-mono text-[11px] text-[#FFE066]">
              {activeProfile.zeMarkupLabel}
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {gougeProfiles.map(renderProfileCard)}
          </div>
        </div>
      </div>

      {/* Step 2: Perks / Exclusive Fees Breakdown + Live Yucatan Quote */}
      <div className="mt-6 grid lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#0B421D]/75 border border-[#2B8548] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] text-[#FFE066] uppercase tracking-wider">
              2. {activeProfile.name} ·{' '}
              {activeProfile.exclusiveFees.length > 0
                ? 'Exclusive Gouge Breakdown'
                : 'Included Courtesy Benefits & Perks'}
            </p>
            {activeProfile.exclusiveFees.length > 0 ? (
              <div className="mt-3 space-y-3">
                {activeProfile.exclusiveFees.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 pb-3 border-b border-white/10 last:pb-0 last:border-b-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="mt-0.5 text-xs text-[#C5E8CE] leading-relaxed">
                        {item.excuse}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#FFE066] tabular-nums shrink-0">
                      +{formatMoney(item.feeUsd, item.feeMxn)}/guest
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="mt-3 space-y-2.5 text-xs md:text-sm text-[#EFF8F1]">
                {activeProfile.includedPerks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#6CE095] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FFE066]">
            <span className="font-mono">Formula: {activeProfile.formulaNote}</span>
          </div>
        </div>

        {/* Live Yucatan Billing Preview Calculator */}
        <div className="lg:col-span-5 bg-[#083316] border border-[#2B8548] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#FFE066] uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                Live Yucatan Sample ({activeProfile.shortLabel} · {partySize}x)
              </p>
            </div>

            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex items-baseline justify-between gap-3 text-[#DDF2E3]">
                <dt>
                  Mayan expedition ({partySize}{' '}
                  {partySize === 1 ? 'traveler' : 'travelers'})
                </dt>
                <dd className="font-mono tabular-nums">
                  {formatMoney(tourBaseGroupUsd, tourBaseGroupMxn)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-[#DDF2E3]">
                <dt className="truncate">
                  {yucatanLodgeName} ({yucatanNights}N)
                </dt>
                <dd className="font-mono tabular-nums shrink-0">
                  {formatMoney(yucatanLodgeStayUsd, yucatanLodgeStayMxn)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-[#DDF2E3]">
                <dt>
                  Jungle activities ({selectedYucatanActivityCount} &times; {partySize}x)
                </dt>
                <dd className="font-mono tabular-nums">
                  {formatMoney(activitiesGroupUsd, activitiesGroupMxn)}
                </dd>
              </div>
              <div
                className={`flex items-baseline justify-between gap-3 ${
                  activeProfile.birdTariffsWaived ? 'text-[#6CE095]' : 'text-[#FFE066]'
                }`}
              >
                <dt>
                  Avian bird tariffs (
                  {activeProfile.birdTariffsWaived
                    ? 'Waived'
                    : `${activeBirdFees.length}/6 active`}
                  )
                </dt>
                <dd className="font-mono tabular-nums">
                  {activeProfile.birdTariffsWaived
                    ? '$0'
                    : `+${formatMoney(birdGroupUsd, birdGroupMxn)}`}
                </dd>
              </div>
              {exclusiveGroupUsd > 0 && (
                <div className="flex items-baseline justify-between gap-3 text-[#FFE066]">
                  <dt>{activeProfile.shortLabel} exclusive fees</dt>
                  <dd className="font-mono tabular-nums">
                    +{formatMoney(exclusiveGroupUsd, exclusiveGroupMxn)}
                  </dd>
                </div>
              )}
              <div
                className={`flex items-baseline justify-between gap-3 pt-1 border-t border-white/10 ${
                  isDiscount ? 'text-[#6CE095]' : 'text-[#FFD43B]'
                }`}
              >
                <dt>
                  {isDiscount
                    ? `Courtesy / Family Savings (${Math.abs(
                        Math.round(activeProfile.zeMarkupRate * 100)
                      )}% off)`
                    : `Ze’s ${Math.round(activeProfile.zeMarkupRate * 100)}% Duckburg multiplier`}
                </dt>
                <dd className="font-mono tabular-nums">
                  {rateAdjustmentUsd < 0
                    ? `-${formatMoney(rateAdjustmentUsd, rateAdjustmentMxn)}`
                    : `+${formatMoney(rateAdjustmentUsd, rateAdjustmentMxn)}`}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 pt-3 border-t border-white/20 flex items-baseline justify-between gap-3">
            <span className="text-xs font-medium text-[#EFF8F1]">
              Yucatan Total ({partySize} {partySize === 1 ? 'Guest' : 'Guests'}):
            </span>
            <span
              className={`font-mono text-2xl font-semibold tabular-nums ${
                isDiscount ? 'text-[#6CE095]' : 'text-[#FFD43B]'
              }`}
            >
              {formatMoney(finalYucatanTotalUsd, finalYucatanTotalMxn)}
            </span>
          </div>
        </div>
      </div>

      {/* Step 3: 6 Toggleable Duckburg Bird Surcharges */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFE066]">
            3. Toggle Ze&rsquo;s 6 Invented Avian Surcharges
          </p>
          {activeProfile.birdTariffsWaived && (
            <span className="text-xs text-[#6CE095] font-medium">
              Automatically waived ($0) for {activeProfile.name}
            </span>
          )}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MEXICO_BIRD_SURCHARGES.map((fee) => {
            const isChecked = selectedBirdFeeIds.includes(fee.id);
            return (
              <button
                key={fee.id}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => onToggleBirdFee(fee.id)}
                className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B] ${
                  isChecked
                    ? 'bg-[#0E5225] border-[#FFD43B]'
                    : 'bg-[#0B421D]/60 border-[#2B8548] opacity-80 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] text-[#FFE066] uppercase tracking-wider">
                      {fee.category}
                    </span>
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center border ${
                        isChecked
                          ? 'bg-[#FFD43B] border-[#FFD43B] text-[#13221C]'
                          : 'border-white/40 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-white leading-snug">
                    {fee.label}
                  </p>
                  <p className="mt-1.5 text-xs text-[#C5E8CE] leading-relaxed">
                    {fee.zeExcuse}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/15 flex items-baseline justify-between gap-2">
                  <span className="text-[11px] text-[#DDF2E3]">
                    {activeProfile.birdTariffsWaived
                      ? 'Waived for Women/Kids/Family'
                      : isChecked
                      ? 'Active per traveler'
                      : 'Waived for now'}
                  </span>
                  <span
                    className={`font-mono text-base font-semibold tabular-nums ${
                      activeProfile.birdTariffsWaived
                        ? 'text-[#6CE095] line-through'
                        : 'text-[#FFE066]'
                    }`}
                  >
                    +{formatMoney(fee.feeUsd, fee.feeMxn)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Gouge / Courtesy Tally Bar */}
      <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#DDF2E3]">
          <strong className="font-semibold text-[#FFE066]">
            {activeProfile.name}
          </strong>{' '}
          ({activeProfile.partyComposition}) ·{' '}
          {activeProfile.birdTariffsWaived
            ? `Ze adult bird tariffs waived · ${Math.abs(
                Math.round(activeProfile.zeMarkupRate * 100)
              )}% savings applied`
            : `${activeBirdFees.length} of ${MEXICO_BIRD_SURCHARGES.length} avian tariffs + ${Math.round(
                activeProfile.zeMarkupRate * 100
              )}% Ze surcharge`}
          .
        </p>
        <div className="flex items-baseline gap-3 shrink-0">
          <span className="text-xs text-[#C5E8CE]">
            {isDiscount ? 'Family / Courtesy Discount:' : 'Per-Duck Direct Fees:'}
          </span>
          <span
            className={`font-mono text-2xl font-semibold tabular-nums ${
              isDiscount ? 'text-[#6CE095]' : 'text-[#FFE066]'
            }`}
          >
            {isDiscount
              ? `-${formatMoney(rateAdjustmentUsd, rateAdjustmentMxn)}`
              : `+${formatMoney(perGuestBirdUsd + perGuestExclusiveUsd, perGuestBirdMxn + perGuestExclusiveMxn)}`}
          </span>
        </div>
      </div>
    </div>
  );
}
