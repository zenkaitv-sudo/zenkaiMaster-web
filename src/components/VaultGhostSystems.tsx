"use client";

import { motion } from "motion/react";
import { VAULT_GHOST_DETAILS } from "@/data/catalog";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const AMBER = "#E0A15E";

const BLACKOUT_STAGES = [10, 30, 50, 70, 90] as const;
const BOSS_STAGES = [20, 40, 60, 80, 100] as const;

const parseStars = (requirement: string) => {
  const match = requirement.match(/(\d+)\s*Stars?/i);
  return match ? Number(match[1]) : 0;
};

// campaign tiers drawn to scale: each segment's width is its share of the 100 stages
export function TierBar() {
  const tiers = VAULT_GHOST_DETAILS.tiers;
  const total = tiers.reduce((sum, tier) => sum + tier.count, 0);

  return (
    <div>
      <div className="flex h-16 gap-1 sm:h-20">
        {tiers.map((tier, idx) => (
          <motion.div
            key={tier.name}
            className="relative h-full origin-left overflow-hidden rounded-[6px]"
            style={{ flexGrow: tier.count, flexBasis: 0, backgroundColor: AMBER, opacity: 0.35 + idx * 0.2 }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, delay: idx * 0.12, ease: EASE_EXPO }}
          >
            <span className="absolute bottom-2 left-2.5 hidden text-[12px] font-semibold text-[#07111C] sm:block">
              {tier.count > 5 ? tier.count : ""}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[12px] text-[var(--faint)]">
        <span>Stage 1</span>
        <span>Stage {total}</span>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {tiers.map((tier, idx) => (
          <div key={tier.name} className="border-t pt-4" style={{ borderColor: `rgba(224, 161, 94, ${0.35 + idx * 0.2})` }}>
            <dt className="editorial-heading text-[22px] font-semibold text-[var(--ink)]">{tier.name}</dt>
            <dd className="mt-1 text-[13px] text-[var(--muted)]">
              {tier.range}, {tier.count} stages
            </dd>
            <dd className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{tier.notes}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// 1 to 100 track with blackout heists and chief warden bosses placed where they fall
export function MilestoneTrack() {
  const markers = [
    ...BLACKOUT_STAGES.map((stage) => ({ stage, kind: "blackout" as const })),
    ...BOSS_STAGES.map((stage) => ({ stage, kind: "boss" as const })),
  ].sort((a, b) => a.stage - b.stage);

  return (
    <div>
      <div className="relative h-24 sm:h-28">
        <motion.div
          className="absolute inset-x-0 top-1/2 h-px origin-left bg-[var(--line-strong)]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, ease: EASE_EXPO }}
        />
        {markers.map((marker, idx) => (
          <motion.div
            key={marker.stage}
            className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${marker.stage}%` }}
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, delay: 0.3 + idx * 0.07, ease: EASE_EXPO }}
          >
            <span
              className={
                marker.kind === "boss"
                  ? "block h-3.5 w-3.5 rotate-45 bg-[var(--accent)] sm:h-4 sm:w-4"
                  : "block h-3.5 w-3.5 rounded-full border-2 bg-[#07111C] sm:h-4 sm:w-4"
              }
              style={marker.kind === "blackout" ? { borderColor: AMBER } : undefined}
            />
            <span
              className={
                marker.stage % 20 === 0
                  ? "absolute top-6 text-[11px] text-[var(--muted)] tabular-nums sm:text-[12px]"
                  : "absolute bottom-6 text-[11px] text-[var(--muted)] tabular-nums sm:text-[12px]"
              }
            >
              {marker.stage}
            </span>
          </motion.div>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-[var(--muted)]">
        <li className="flex items-center gap-2.5">
          <span aria-hidden="true" className="block h-3 w-3 rounded-full border-2" style={{ borderColor: AMBER }} />
          Blackout Heist every 10th stage from 10
        </li>
        <li className="flex items-center gap-2.5">
          <span aria-hidden="true" className="block h-3 w-3 rotate-45 bg-[var(--accent)]" />
          Twin-beam Chief Warden boss every 20th stage
        </li>
      </ul>
    </div>
  );
}

// gadgets as big rows with their upgrade path
export function GadgetRows() {
  return (
    <ul className="border-t border-[var(--line)]">
      {VAULT_GHOST_DETAILS.gadgets.map((gadget, idx) => (
        <motion.li
          key={gadget.name}
          className="group grid grid-cols-1 gap-2 border-b border-[var(--line)] py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: idx * 0.05, ease: EASE_EXPO }}
        >
          <span className="index-label sm:col-span-1">0{idx + 1}</span>
          <h3 className="type-poster text-[clamp(2.25rem,4.5vw,3.75rem)] text-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 sm:col-span-5">
            {gadget.name}
          </h3>
          <p className="text-[16px] leading-relaxed text-[var(--muted)] sm:col-span-4">{gadget.role}</p>
          <p className="text-[14px] sm:col-span-2 sm:text-right">
            <span className="text-[var(--faint)]">Upgrade </span>
            <span style={{ color: AMBER }}>{gadget.upgradePerk}</span>
          </p>
        </motion.li>
      ))}
    </ul>
  );
}

// star track: where each Nyx suit unlocks on the way to 180 stars
export function SuitTrack() {
  const suits = VAULT_GHOST_DETAILS.suits.map((suit) => ({ ...suit, stars: parseStars(suit.unlockRequirement) }));
  const maxStars = Math.max(...suits.map((suit) => suit.stars), 1);

  return (
    <div>
      <div className="relative hidden h-40 md:block">
        <motion.div
          className="absolute inset-x-0 top-1/2 h-[2px] origin-left"
          style={{ background: `linear-gradient(90deg, rgba(224,161,94,0.2), ${AMBER})` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, ease: EASE_EXPO }}
        />
        {suits.map((suit, idx) => {
          const above = idx % 2 === 0;
          return (
            <motion.div
              key={suit.name}
              className="absolute top-1/2"
              style={{ left: `${(suit.stars / maxStars) * 100}%` }}
              initial={{ opacity: 0, y: above ? 12 : -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.7, delay: 0.3 + idx * 0.1, ease: EASE_EXPO }}
            >
              <span
                className="absolute top-0 left-0 block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ backgroundColor: AMBER }}
              />
              <span
                className={
                  "absolute w-max max-w-[11rem] " +
                  (idx === 0
                    ? "left-0 text-left "
                    : idx === suits.length - 1
                      ? "right-0 text-right "
                      : "-translate-x-1/2 text-center ") +
                  (above ? "bottom-4" : "top-4")
                }
              >
                <span className="block text-[15px] font-semibold text-[var(--ink)]">{suit.name}</span>
                <span className="block text-[12px] text-[var(--muted)]">{suit.unlockRequirement}</span>
              </span>
            </motion.div>
          );
        })}
      </div>

      <ol className="flex flex-col border-t border-[var(--line)] md:hidden">
        {suits.map((suit) => (
          <li key={suit.name} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4">
            <span className="text-[16px] font-semibold text-[var(--ink)]">{suit.name}</span>
            <span className="text-[13px]" style={{ color: AMBER }}>
              {suit.unlockRequirement}
            </span>
          </li>
        ))}
      </ol>

      <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 text-[14px] text-[var(--muted)] sm:grid-cols-2 lg:grid-cols-5">
        {suits.map((suit) => (
          <li key={suit.name}>
            <span className="text-[var(--ink)]">{suit.name}:</span> {suit.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
