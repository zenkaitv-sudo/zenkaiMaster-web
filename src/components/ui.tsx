import { ZENKAI_CATALOG, type ReleaseStatus, type ZenkaiApp } from "@/data/catalog";
import { cn } from "@/lib/utils";

export interface AppFact {
  readonly label: string;
  readonly value: string;
}

export interface AppTagGroup {
  readonly title: string;
  readonly items: readonly string[];
}

export interface AppWorld {
  /** panel ground sampled from the app's own key art */
  readonly bg: string;
  /** highlight colour sampled from the same art */
  readonly accent: string;
  readonly verb: string;
  readonly kind: string;
  readonly tagline: string;
  /** portrait capture for the home hero; releases without one stay out of the hero */
  readonly heroShot?: string;
  readonly shots?: readonly [string, string];
  readonly facts: readonly AppFact[];
  /** how to play the browser build, shown beside the playable phone */
  readonly controls?: readonly string[];
  readonly tags?: readonly AppTagGroup[];
  readonly snow?: boolean;
  /** scroll story on the release page, one step per capture */
  readonly story?: readonly { readonly title: string; readonly body: string; readonly shotIndex: number }[];
  /** words for the release page ticker */
  readonly ticker?: readonly string[];
  /** wide art behind the closing download band */
  readonly bandArt?: string;
}

// colour worlds and short copy per release, kept beside the catalog facts they summarise
export const APP_WORLDS: Record<string, AppWorld> = {
  "vault-ghost": {
    bg: "#07111C",
    accent: "#E0A15E",
    verb: "Sneak",
    kind: "Stealth game",
    tagline: "Slip past wardens, drones and cameras across 100 one-thumb heists.",
    heroShot: "/images/vault-ghost/app_screenshot_4.webp",
    shots: ["/images/vault-ghost/app_screenshot_4.webp", "/images/vault-ghost/app_screenshot_2.webp"],
    facts: [
      { label: "Stages", value: "100" },
      { label: "APK", value: "542 KB" },
      { label: "Android", value: "7.0+" },
    ],
    controls: [
      "Drag on the floor to steer, or use WASD and the arrow keys",
      "Q drops a Decoy Ping, E a Smoke Bomb",
      "F or Space for a Back-Stun from behind",
    ],
    tags: [
      { title: "Gadget upgrades", items: ["Shock Glove", "Sonic Repeater", "Smoke Pouches", "Stealth Battery"] },
      { title: "Support drops", items: ["Phantom Cloak", "EMP Jammer", "Chrono Surge"] },
    ],
  },
  "stack-or-stop": {
    bg: "#0B1238",
    accent: "#68D6FA",
    verb: "Stack",
    kind: "Arcade stacker",
    tagline: "Drop the floor, land the perfect, then choose: bank the coins or keep building.",
    heroShot: "/images/stack-or-stop/app_screenshot_2.webp",
    shots: ["/images/stack-or-stop/app_screenshot_2.webp", "/images/stack-or-stop/app_screenshot_3.webp"],
    facts: [
      { label: "Worlds", value: "26" },
      { label: "APK", value: "2.8 MB" },
      { label: "Android", value: "8.0+" },
    ],
    controls: [
      "Press Play, then tap the playfield or press Space to drop a floor",
      "Every 5 floors: collect your coins or keep building",
    ],
    tags: [
      {
        title: "26 worlds",
        items: [
          "Midnight", "Cat Town", "Jungle", "Moon Base", "Sunset", "Mint", "Galaxy", "Deep Sea",
          "Candy Hills", "Ice Kingdom", "Volcano", "Desert", "Sakura", "Castle", "Spooky Night", "Farm",
          "Pine Forest", "Neon Grid", "Pirate Cove", "Dino Land", "Flower Garden", "Rainbow",
          "Mars Mission", "Beach", "Winter Village", "Mushroom Forest",
        ],
      },
      {
        title: "Daily challenges",
        items: ["Reach height 20", "5 perfect drops in a row", "150 coins in one run", "Hit the x4 multiplier"],
      },
    ],
    story: [
      {
        title: "Your tower, today",
        body: "The home screen shows today's challenge, your best height, coins and trophies, dressed in whichever world is up. Here, Cat Town.",
        shotIndex: 0,
      },
      {
        title: "One tap, one floor",
        body: "A floor slides across; tap to drop it. Only the part that lands stays, so line it up. Three perfect drops in a row repair the tower.",
        shotIndex: 1,
      },
      {
        title: "Stop, or keep going?",
        body: "Every 5 floors: collect and finish to bank your coins, or keep building to push the multiplier up to x5. Miss before you collect and those coins are gone.",
        shotIndex: 2,
      },
      {
        title: "A new goal every day",
        body: "Daily challenges like height 20 or five perfects in a row, the same for every player, with bonus coins and a streak to keep.",
        shotIndex: 3,
      },
      {
        title: "30 trophies",
        body: "From your first 5 floors to a 100-floor Century Tower. Every trophy pays coins, with progress bars and lifetime stats.",
        shotIndex: 5,
      },
      {
        title: "26 worlds",
        body: "From the Midnight city to Mushroom Forest, each with its own floors, sky and drifting effects. Let them shuffle, or unlock a favourite with coins.",
        shotIndex: 6,
      },
    ],
    ticker: ["26 worlds", "One tap", "Perfect drops", "Collect or keep building", "x5 multiplier", "30 trophies", "Daily challenge"],
    bandArt: "/images/stack-or-stop/feature_graphic_1024x500.webp",
  },
  manga: {
    bg: "#140B2E",
    accent: "#D29BE3",
    verb: "Read",
    kind: "Manga reader",
    tagline: "A quick, tidy manga reader with offline chapters and reading streaks.",
    heroShot: "/images/manga/app_screenshot_3.webp",
    shots: ["/images/manga/app_screenshot_3.webp", "/images/manga/app_screenshot_1.webp"],
    facts: [
      { label: "Modes", value: "Scroll & page" },
      { label: "Sources", value: "2" },
      { label: "Android", value: "7.0+" },
    ],
    story: [
      {
        title: "Find something to read",
        body: "A home feed with genre filters, a Surprise Me pick and the latest updates.",
        shotIndex: 0,
      },
      {
        title: "Pick it up",
        body: "Every title has its synopsis and chapter list, a source server switch, and a one-tap bookmark into your library.",
        shotIndex: 1,
      },
      {
        title: "Read your way",
        body: "Vertical scroll or page by page, with zoom, a Data Saver mode, and chapters you can download for offline reading.",
        shotIndex: 2,
      },
      {
        title: "Search everything",
        body: "Live catalog search with status filters and sorting.",
        shotIndex: 3,
      },
    ],
    tags: [
      { title: "Library shelves", items: ["Reading", "Plan to Read", "Completed"] },
      { title: "Reader", items: ["Vertical scroll", "Page flip", "Zoom", "Data Saver", "Offline chapters", "Safe Mode"] },
    ],
    ticker: ["Vertical scroll", "Page by page", "Offline chapters", "Reading streaks", "Data Saver", "Safe Mode", "Two sources"],
    bandArt: "/images/manga/featured_image_1024x500.webp",
  },
  "frostpine-plow": {
    bg: "#0B1422",
    accent: "#F4B23C",
    verb: "Plow",
    kind: "Cozy driving game",
    tagline: "Clear snowy roads across 20 towns, chain drift combos and run errands for the villagers.",
    facts: [
      { label: "Towns", value: "20" },
      { label: "Weather", value: "7 kinds" },
      { label: "Android", value: "8.0+" },
    ],
    tags: [
      {
        title: "Weather",
        items: ["Winter", "Blizzard", "Monsoon", "Autumn", "Spring", "Summer", "Aurora"],
      },
      { title: "Modes", items: ["Open world", "Levels", "Free Play", "Race", "Endless"] },
      { title: "Errands", items: ["Groceries", "Firewood", "Parcels", "Rides", "Clearing drifts"] },
    ],
    snow: true,
    ticker: ["20 towns", "Drift combos", "Aurora nights", "Blizzards", "Explore on foot", "Salt spreader", "Race", "Endless"],
    bandArt: "/images/frostpine-plow/feature_graphic.svg",
  },
};

export function getAppWorld(id: string): AppWorld {
  return APP_WORLDS[id] ?? APP_WORLDS["vault-ghost"];
}

export function getAppDestination(app: ZenkaiApp): string {
  return app.detailRoute ?? "/apps";
}

export function getAppByRoute(route: string): ZenkaiApp | undefined {
  return ZENKAI_CATALOG.find((app) => app.detailRoute === route);
}

interface RollLabelProps {
  readonly children: string;
  readonly className?: string;
}

// label that rolls up on hover of its parent link or button
export function RollLabel({ children, className }: RollLabelProps) {
  return (
    <span className={cn("roll", className)}>
      <span className="roll-track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

interface StatusTextProps {
  readonly status: ReleaseStatus;
  readonly className?: string;
}

const STATUS_STYLE: Record<ReleaseStatus, { label: string; color: string }> = {
  Released: { label: "Out now", color: "var(--success)" },
  "Coming Soon": { label: "Coming soon", color: "#9BD7F5" },
  "In Development": { label: "In development", color: "var(--warning)" },
};

// plain status line with a small coloured dot, no pill
export function StatusText({ status, className }: StatusTextProps) {
  const style = STATUS_STYLE[status];
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: style.color }} />
      <span>{style.label}</span>
    </span>
  );
}
