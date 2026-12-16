"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { VAULT_GHOST_DETAILS } from "@/data/catalog";
import { cn } from "@/lib/utils";

type ExplorerTab = "tiers" | "gadgets" | "suits";

const EXPLORER_TABS: readonly { id: ExplorerTab; label: string }[] = [
  { id: "tiers", label: "Campaign Tiers (100)" },
  { id: "gadgets", label: "Gadget Lab" },
  { id: "suits", label: "Shadow Armory Suits (5)" },
];

// interactive specification explorer letting players inspect real campaign tiers, gadgets, and suits
export function VaultGhostStageExplorer() {
  const [activeTab, setActiveTab] = useState<ExplorerTab>("tiers");

  return (
    <div className="bg-[var(--surface)] p-6 sm:p-8">
      <div
        role="tablist"
        aria-label="Vault Ghost game systems"
        className="flex flex-wrap gap-2 pb-2"
      >
        {EXPLORER_TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`vg-tab-${tab.id}`}
              aria-controls={`vg-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "press-target relative inline-flex min-h-11 items-center rounded-[2px] px-4 py-2 text-[15px] font-semibold transition-colors",
                selected
                  ? "text-[var(--bg)]"
                  : "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-strong)]"
              )}
            >
              {selected && (
                <motion.span
                  layoutId="vg-explorer-active-tab"
                  transition={{ type: "spring", duration: 0.28, bounce: 0 }}
                  className="absolute inset-0 rounded-[2px] bg-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "tiers" && (
        <div
          id="vg-panel-tiers"
          role="tabpanel"
          aria-labelledby="vg-tab-tiers"
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {VAULT_GHOST_DETAILS.tiers.map((tier) => (
            <div key={tier.name} className="bg-[var(--bg)] p-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="editorial-heading text-xl font-semibold text-[var(--ink)]">
                  {tier.name}
                </h3>
                <span className="tabular-nums text-[15px] font-semibold text-[var(--accent-text)]">
                  {tier.count} stages
                </span>
              </div>
              <p className="mt-1 text-[14px] font-medium text-[var(--muted)]">{tier.range}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]">{tier.notes}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "gadgets" && (
        <div
          id="vg-panel-gadgets"
          role="tabpanel"
          aria-labelledby="vg-tab-gadgets"
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {VAULT_GHOST_DETAILS.gadgets.map((gadget) => (
            <div key={gadget.name} className="bg-[var(--bg)] p-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="editorial-heading text-xl font-semibold text-[var(--ink)]">
                  {gadget.name}
                </h3>
                <span className="text-[14px] font-semibold text-[var(--accent-text)]">
                  {gadget.upgradePerk}
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]">{gadget.role}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "suits" && (
        <div
          id="vg-panel-suits"
          role="tabpanel"
          aria-labelledby="vg-tab-suits"
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {VAULT_GHOST_DETAILS.suits.map((suit) => (
            <div key={suit.name} className="bg-[var(--bg)] p-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="editorial-heading text-xl font-semibold text-[var(--ink)]">
                  {suit.name}
                </h3>
                <span className="tabular-nums text-[14px] font-semibold text-[var(--accent-text)]">
                  {suit.unlockRequirement}
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]">
                {suit.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
