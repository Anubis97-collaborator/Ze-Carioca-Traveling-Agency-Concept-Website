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
        className={`p-4 border-[1.5px] text-left transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
          isSelected
            ? 'bg-[#0D3021] border-[#DDAA33] ring-1 ring-[#DDAA33]'
            : 'bg-[#103A28] border-white/25 hover:border-white/60'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-xl font-bold text-[#F8F5EE] leading-snug">
              {profile.id === 'scrooge' && (
                <Crown className="w-4 h-4 text-[#DDAA33] shrink-0" aria-hidden="true" />
              )}
              {profile.rateCategory === 'women-children' && (
                <HeartHandshake className="w-4 h-4 text-[#9FE2B4] shrink-0" aria-hidden="true" />
              )}
              {profile.rateCategory === 'family' && (
                <Users className="w-4 h-4 text-[#9FE2B4] shrink-0" aria-hidden="true" />
              )}
              {profile.name}
            </span>
            <span
              className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                isProfileDiscount ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
              }`}
            >
              {profile.zeMarkupRate > 0
                ? `+${Math.round(profile.zeMarkupRate * 100)}%`
                : profile.zeMarkupRate < 0
                ? `${Math.round(profile.zeMarkupRate * 100)}%`
                : '0%'}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#D7E6DB]">{profile.subtitle}</p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-white/15 flex items-baseline justify-between gap-2 text-xs">
          <span className="text-[#F8F5EE]/90 truncate">{profile.partyComposition}</span>
          <span
            className={`font-mono font-bold tabular-nums shrink-0 ${
              isProfileDiscount ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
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
    <div className="mt-12 bg-[#164E36] text-[#F8F5EE] border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/20">
        <div className="max-w-2xl min-w-0">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#DDAA33] mb-1.5">
            <Feather className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Duckburg, Women, Kids &amp; Family Pricing · Ze Carioca&rsquo;s Travel Roster
          </p>
          <h4 className="font-display text-2xl md:text-3xl font-bold text-[#F8F5EE] leading-tight">
            {activeProfile.zeGreeting}
          </h4>
          <p className="mt-2 text-xs md:text-sm text-[#E4EFE7] leading-relaxed">
            Compare special Women &amp; Children discounts for{' '}
            <strong className="font-semibold text-white">Daisy Duck</strong> and{' '}
            <strong className="font-semibold text-white">Huey, Dewey &amp; Louie</strong>, Disney Family Bundles for{' '}
            <strong className="font-semibold text-white">Goofy &amp; Max</strong> or{' '}
            <strong className="font-semibold text-white">Mickey, Minnie, Morty &amp; Ferdie</strong>, alongside Ze&rsquo;s extra gouges for Donald &amp; Scrooge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto shrink-0">
          <button
            type="button"
            onClick={onSelectAllBirdFees}
            className="w-full min-[420px]:w-auto text-center px-3.5 py-2.5 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] border border-[#1B2B20] transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
            className="w-full min-[420px]:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8F5EE] bg-[#103A28] hover:bg-[#0D3021] disabled:opacity-50 border border-white/30 transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Ze&rsquo;s Defaults
          </button>
        </div>
      </div>

      {/* Step 1: Categorized Guest, Women, Kids & Family Selector */}
      <div
        className="mt-6 space-y-6"
        role="radiogroup"
        aria-label="Traveler pricing tiers and family bundles"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#9FE2B4]">
              1A · Women &amp; Children Rates · Daisy Duck (-15%) &amp; Huey, Dewey &amp; Louie (-35%)
            </p>
            <span className="font-mono text-[11px] text-[#E4EFE7]">
              Adult Bird Gouges Waived
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {womenChildrenProfiles.map(renderProfileCard)}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#9FE2B4]">
              1B · Classic Family Bundles · Goofy &amp; Max (-22%) · Mickey, Minnie, Morty &amp; Ferdie (-28%)
            </p>
            <span className="font-mono text-[11px] text-[#E4EFE7]">
              Combined Multi-Guest Family Savings
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {familyProfiles.map(renderProfileCard)}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33]">
              1C · Classic Duckburg Adult Tiers · Donald (+18%), Scrooge (+35%) &amp; Standard
            </p>
            <span className="font-mono text-[11px] text-[#DDAA33]">
              {activeProfile.zeMarkupLabel}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gougeProfiles.map((profile, idx) => (
              <div
                key={profile.id}
                className={idx === 2 ? 'md:col-span-2 lg:col-span-1 flex [&>*]:w-full' : 'flex [&>*]:w-full'}
              >
                {renderProfileCard(profile)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 2: Perks / Exclusive Fees Breakdown + Live Yucatan Quote */}
      <div className="mt-6 grid lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#103A28] border-[1.5px] border-white/25 p-4 sm:p-5 flex flex-col justify-between min-w-0">
          <div>
            <p className="font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-[0.12em]">
              2 · {activeProfile.name} ·{' '}
              {activeProfile.exclusiveFees.length > 0
                ? 'Exclusive Gouge Breakdown'
                : 'Included Courtesy Benefits & Perks'}
            </p>
            {activeProfile.exclusiveFees.length > 0 ? (
              <div className="mt-3 space-y-3">
                {activeProfile.exclusiveFees.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 pb-3 border-b border-white/15 last:pb-0 last:border-b-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#F8F5EE]">{item.label}</p>
                      <p className="mt-0.5 text-xs text-[#D7E6DB] leading-relaxed">
                        {item.excuse}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#DDAA33] tabular-nums shrink-0">
                      +{formatMoney(item.feeUsd, item.feeMxn)}/guest
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="mt-3 space-y-2.5 text-xs md:text-sm text-[#F8F5EE]">
                {activeProfile.includedPerks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#9FE2B4] shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#DDAA33]">
            <span className="font-mono">Formula: {activeProfile.formulaNote}</span>
          </div>
        </div>

        {/* Live Yucatan Billing Preview Calculator */}
        <div className="lg:col-span-5 bg-[#0A261A] border-[1.5px] border-white/25 p-4 sm:p-5 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#DDAA33] uppercase tracking-[0.12em]">
                <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Live Yucatan Sample ({activeProfile.shortLabel} · {partySize}x)
              </p>
            </div>

            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex items-baseline justify-between gap-3 text-[#E4EFE7]">
                <dt className="min-w-0">
                  Mayan expedition ({partySize}{' '}
                  {partySize === 1 ? 'traveler' : 'travelers'})
                </dt>
                <dd className="font-mono tabular-nums shrink-0">
                  {formatMoney(tourBaseGroupUsd, tourBaseGroupMxn)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-[#E4EFE7]">
                <dt className="truncate min-w-0">
                  {yucatanLodgeName} ({yucatanNights}N)
                </dt>
                <dd className="font-mono tabular-nums shrink-0">
                  {formatMoney(yucatanLodgeStayUsd, yucatanLodgeStayMxn)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-[#E4EFE7]">
                <dt className="min-w-0">
                  Jungle activities ({selectedYucatanActivityCount} &times; {partySize}x)
                </dt>
                <dd className="font-mono tabular-nums shrink-0">
                  {formatMoney(activitiesGroupUsd, activitiesGroupMxn)}
                </dd>
              </div>
              <div
                className={`flex items-baseline justify-between gap-3 ${
                  activeProfile.birdTariffsWaived ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
                }`}
              >
                <dt className="min-w-0">
                  Avian bird tariffs (
                  {activeProfile.birdTariffsWaived
                    ? 'Waived'
                    : `${activeBirdFees.length}/6 active`}
                  )
                </dt>
                <dd className="font-mono tabular-nums shrink-0">
                  {activeProfile.birdTariffsWaived
                    ? '$0'
                    : `+${formatMoney(birdGroupUsd, birdGroupMxn)}`}
                </dd>
              </div>
              {exclusiveGroupUsd > 0 && (
                <div className="flex items-baseline justify-between gap-3 text-[#DDAA33]">
                  <dt className="min-w-0">{activeProfile.shortLabel} exclusive fees</dt>
                  <dd className="font-mono tabular-nums shrink-0">
                    +{formatMoney(exclusiveGroupUsd, exclusiveGroupMxn)}
                  </dd>
                </div>
              )}
              <div
                className={`flex items-baseline justify-between gap-3 pt-1 border-t border-white/15 ${
                  isDiscount ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
                }`}
              >
                <dt className="min-w-0">
                  {isDiscount
                    ? `Courtesy / Family Savings (${Math.abs(
                        Math.round(activeProfile.zeMarkupRate * 100)
                      )}% off)`
                    : `Ze’s ${Math.round(activeProfile.zeMarkupRate * 100)}% Duckburg multiplier`}
                </dt>
                <dd className="font-mono tabular-nums shrink-0">
                  {rateAdjustmentUsd < 0
                    ? `-${formatMoney(rateAdjustmentUsd, rateAdjustmentMxn)}`
                    : `+${formatMoney(rateAdjustmentUsd, rateAdjustmentMxn)}`}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 pt-3 border-t border-white/25 flex flex-wrap items-baseline justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F8F5EE]">
              Yucatan Total ({partySize} {partySize === 1 ? 'Guest' : 'Guests'}):
            </span>
            <span
              className={`font-mono text-2xl font-bold tabular-nums ${
                isDiscount ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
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
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#DDAA33]">
            3 · Toggle Ze&rsquo;s 6 Invented Avian Surcharges
          </p>
          {activeProfile.birdTariffsWaived && (
            <span className="font-mono text-[11px] text-[#9FE2B4] font-bold uppercase">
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
                className={`p-4 border-[1.5px] text-left transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33] ${
                  isChecked
                    ? 'bg-[#0D3021] border-[#DDAA33]'
                    : 'bg-[#103A28]/70 border-white/25 opacity-85 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] text-[#DDAA33] uppercase tracking-[0.08em]">
                      {fee.category}
                    </span>
                    <span
                      className={`w-5 h-5 flex items-center justify-center border ${
                        isChecked
                          ? 'bg-[#DDAA33] border-[#DDAA33] text-[#1B2B20]'
                          : 'border-white/40 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[#F8F5EE] leading-snug">
                    {fee.label}
                  </p>
                  <p className="mt-1.5 text-xs text-[#D7E6DB] leading-relaxed">
                    {fee.zeExcuse}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/15 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#E4EFE7]">
                    {activeProfile.birdTariffsWaived
                      ? 'Waived for Women/Kids/Family'
                      : isChecked
                      ? 'Active per traveler'
                      : 'Waived for now'}
                  </span>
                  <span
                    className={`font-mono text-base font-bold tabular-nums ${
                      activeProfile.birdTariffsWaived
                        ? 'text-[#9FE2B4] line-through'
                        : 'text-[#DDAA33]'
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
      <div className="mt-6 pt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#E4EFE7]">
          <strong className="font-semibold text-[#DDAA33]">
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
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D7E6DB]">
            {isDiscount ? 'Family / Courtesy Discount:' : 'Per-Duck Direct Fees:'}
          </span>
          <span
            className={`font-mono text-2xl font-bold tabular-nums ${
              isDiscount ? 'text-[#9FE2B4]' : 'text-[#DDAA33]'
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
