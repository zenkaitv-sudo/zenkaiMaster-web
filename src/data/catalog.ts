import { siteConfig } from "@/data/site";

export type AppCategory = "Games" | "Reading";
export type ReleaseStatus = "Released" | "Coming Soon" | "In Development";

export interface AppScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly width: number;
  readonly height: number;
}

export interface ZenkaiApp {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly category: AppCategory;
  readonly packageId: string;
  readonly version: string;
  readonly platform: string;
  readonly sdkRange: string;
  readonly status: ReleaseStatus;
  readonly apkSize: string | null;
  readonly apkDownloadUrl?: string | null;
  /** browser build of the same game, served from public/play */
  readonly playUrl?: string | null;
  /** SHA-256 of the signing certificate inside the APK (what apksigner prints), not of the file */
  readonly certSha256?: string | null;
  readonly certOwner?: string | null;
  /** SHA-256 of the APK file hosted on this site */
  readonly fileSha256?: string | null;
  readonly uptodownUrl?: string | null;
  readonly permissions: readonly string[];
  readonly privacySummary: string;
  readonly summary: string;
  readonly detailRoute: string | null;
  readonly icon: string | null;
  readonly featureGraphic: string | null;
  readonly screenshots: readonly AppScreenshot[];
  readonly highlights: readonly string[];
}

export interface VaultGhostTier {
  readonly name: string;
  readonly range: string;
  readonly count: number;
  readonly notes: string;
}

export interface VaultGhostGadget {
  readonly name: string;
  readonly role: string;
  readonly upgradePerk: string;
}

export interface VaultGhostSuit {
  readonly name: string;
  readonly unlockRequirement: string;
  readonly description: string;
}

export const VAULT_GHOST_DETAILS = {
  packageId: "com.zenkaimaster.vaultghost",
  versionName: "1.0.0",
  versionCode: 1,
  minSdk: 24,
  targetSdk: 35,
  osRequirement: "Android 7.0+ (Portrait)",
  apkFileName: "VaultGhost-v1.0.0-release.apk",
  apkSize: "542 KB",
  category: "Games / Action & Stealth",
  ageRating: "Everyone / All Ages (Cartoon stealth stun laser, no blood or gore)",
  priceModel: "Free (100% offline, zero ads, zero in-app purchases)",
  permissions: ["android.permission.VIBRATE"],
  sha1: "35:B1:9D:7B:73:A9:B5:E1:1B:50:B4:94:FF:49:ED:00:B1:3B:29:F4",
  sha256: "62:44:49:3F:71:C0:1F:F4:92:52:E8:A9:27:6B:25:C8:6C:26:61:E3:36:D1:E4:4B:9E:88:6A:50:B4:02:30:3B",
  keystoreOwner: "CN=Zenkaimaster, OU=Games, O=Zenkaimaster, L=India, ST=IN, C=IN",
  shortDescription:
    "A one-handed portrait stealth game with 100 infiltration stages, Daily Vault, and Endless mode. Slip past guards, drones, and cameras completely offline with zero ads.",
  fullDescription:
    "Play as Nyx, a shadow rogue sneaking past patrolling Wardens, Elite guards, twin-beam Chief Warden Bosses, sonar Hover Drones, wall cameras, and laser barriers before the timer expires. Take cover inside crates, bushes, and lockers, drop Smoke Bombs in open corridors, distract patrols with Decoy Pings, knock out guards from behind with Back-Stun, slip through paired Secret Duct Tunnels, and creep slowly past broken glass and puddles so noise ripples do not give away your position.", // taste-skill-ignore
  tiers: [
    {
      name: "Easy",
      range: "Stages 1–20",
      count: 20,
      notes: "Core patrol routes, crates, bushes, keys, and single-guard vaults.",
    },
    {
      name: "Moderate",
      range: "Stages 21–55",
      count: 35,
      notes: "Security terminals, wall cameras, noise floors, and blackout milestones.",
    },
    {
      name: "Hard",
      range: "Stages 56–95",
      count: 40,
      notes: "Sonar Hover Drones, laser barriers, paired Secret Ducts, and Chief Wardens.",
    },
    {
      name: "Very Hard",
      range: "Stages 96–100",
      count: 5,
      notes: "Final multi-hazard vaults ending with Stage 100 Chief Warden Boss.",
    },
  ] satisfies readonly VaultGhostTier[],
  milestones: [
    "Blackout Heists every 10th level at stages 10, 30, 50, 70, and 90",
    "Twin-beam Chief Warden Bosses every 20th level at stages 20, 40, 60, 80, and 100",
    "Daily Vault Heist with a fresh seeded layout each day and a +100 Vault Coin first-clear bonus",
    "Endless Vault survival mode with procedural floors and local best-floor tracking",
  ],
  gadgets: [
    {
      name: "Back-Stun",
      role: "Quietly knock out patrolling guards from behind while steering.",
      upgradePerk: "Shock Glove",
    },
    {
      name: "Decoy Ping",
      role: "Rechargeable acoustic lure that pulls Wardens away from key corridors.",
      upgradePerk: "Sonic Repeater",
    },
    {
      name: "Smoke Bomb",
      role: "Concealing cloud for crossing open halls and breaking sightlines.",
      upgradePerk: "Smoke Pouches",
    },
    {
      name: "Stealth Rig",
      role: "Core shadow stamina and terminal interaction cadence.", // taste-skill-ignore
      upgradePerk: "Stealth Battery",
    },
  ] satisfies readonly VaultGhostGadget[],
  suits: [
    {
      name: "Shadow Rogue",
      unlockRequirement: "Equipped by default",
      description: "Classic midnight cloak and cyan goggles.",
    },
    {
      name: "Crimson Phantom",
      unlockRequirement: "15 Stars",
      description: "Obsidian armor wrap with blood red scarf.",
    },
    {
      name: "Solar Viper",
      unlockRequirement: "50 Stars",
      description: "Charcoal stealth suit with gilded visor.",
    },
    {
      name: "Neon Ghost",
      unlockRequirement: "100 Stars",
      description: "Cyber violet weave with plasma lenses.",
    },
    {
      name: "Apex Cyber",
      unlockRequirement: "180 Stars",
      description: "Titanium covert chassis with arctic glow.",
    },
  ] satisfies readonly VaultGhostSuit[],
  supportDrops: ["Phantom Cloak", "EMP Jammer", "Chrono Surge"],
  fieldManualTopics: [
    "Move and Steer (Thumb Steer Pad and Tap-to-Glide floor pathfinding)",
    "Cover inside crates, bushes, and lockers",
    "Back-Stun takedowns from behind",
    "Decoy Ping patrol distraction",
    "Smoke Bomb concealment in open halls",
    "Noise Floor modulation across broken glass and puddles",
    "Security Terminals and paired Secret Duct Tunnels",
    "Sonar Hover Drones and twin-beam Chief Warden Bosses",
    "Vault Keys, Vault Gems, 3-Star and S-Rank extraction targets",
  ],
};

export const ZENKAI_CATALOG: readonly ZenkaiApp[] = [
  {
    id: "vault-ghost",
    name: "Vault Ghost",
    subtitle: "Portrait Stealth Infiltration Game",
    category: "Games",
    packageId: "com.zenkaimaster.vaultghost",
    version: "1.0.0",
    platform: "Android 7.0+",
    sdkRange: "minSdk 24 / targetSdk 35",
    status: "Released",
    apkSize: "542 KB",
    apkDownloadUrl: siteConfig.vaultGhostApkPath,
    playUrl: "/play/vault-ghost/index.html",
    certSha256: VAULT_GHOST_DETAILS.sha256,
    certOwner: VAULT_GHOST_DETAILS.keystoreOwner,
    fileSha256: "7d63e9cdc1002b8fa4fb446ad114f03b7350507fecdd16e3f57f22e2d559d234",
    uptodownUrl: siteConfig.vaultGhostUptodownUrl,
    permissions: ["android.permission.VIBRATE"],
    privacySummary: "100% offline. Zero ads, zero in-app purchases, zero tracking.",
    summary:
      "One-handed portrait stealth game featuring 100 campaign stages across four difficulty tiers, milestone Blackout Heists, twin-beam Chief Warden Bosses, Daily Vault Heist, Endless Vault mode, Shadow Armory upgrades, and an animated Visual Field Manual.",
    detailRoute: "/games/vault-ghost",
    icon: "/images/vault-ghost/app_icon_512.webp",
    featureGraphic: "/images/vault-ghost/feature_graphic_1024x500.webp",
    screenshots: [
      {
        src: "/images/vault-ghost/app_screenshot_1.webp",
        alt: "Vault Ghost title screen showing Campaign, Quick Play, Daily Heist, Endless Vault, Armory, Guide, and Settings",
        caption: "Title screen with Campaign, Quick Play, Daily Heist, Endless Vault, Armory, Guide, and Settings.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/vault-ghost/app_screenshot_2.webp",
        alt: "Vault Ghost 100-stage Mission Select displaying four difficulty tiers, Star counter, Coins, and S-Rank targets",
        caption: "100-stage Mission Select with difficulty tiers, Stage Preview, Coins, Stars, and S-Rank targets.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/vault-ghost/app_screenshot_3.webp",
        alt: "Shadow Armory interface displaying five Star-unlocked Nyx suits and the Gadget Lab",
        caption: "Shadow Armory with Star-unlocked Nyx Suits and Coin Gadget Upgrade Lab.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/vault-ghost/app_screenshot_4.webp",
        alt: "Vault Ghost portrait stealth gameplay showing top HUD, crate and bush cover, Warden light cone, Thumb Steer Pad, and gadgets",
        caption: "One-handed stealth gameplay with top HUD, Pause control, Thumb Steer Pad, and multi-touch gadgets.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/vault-ghost/app_screenshot_5.webp",
        alt: "Endless Vault floor showing Hover Drone sonar, paired Secret Duct Tunnels, glass shards, puddles, and laser lock",
        caption: "Endless Vault survival mode with Drones, paired Secret Ducts, Glass, and Puddle noise hazards.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/vault-ghost/app_screenshot_6.webp",
        alt: "Visual Field Manual presenting animated cards for controls, cover, gadgets, noise floors, and enemies",
        caption: "Visual Field Manual with animated diagram cards for controls, cover, gadgets, and enemies.",
        width: 680,
        height: 1520,
      },
    ],
    highlights: [
      "100 stages across Easy (20), Moderate (35), Hard (40), and Very Hard (5)",
      "Blackout Heists (10, 30, 50, 70, 90) and Chief Warden Bosses (20, 40, 60, 80, 100)",
      "Multi-touch Back-Stun, Decoy Ping, and Smoke Bomb usable while steering",
      "Compact 542 KB signed APK with VIBRATE-only permission",
    ],
  },
  {
    id: "stack-or-stop",
    name: "Stack or Stop",
    subtitle: "One-Tap Arcade Tower Stacking Game",
    category: "Games",
    packageId: "com.zenkaimaster.stackorstop",
    version: "1.0.1",
    platform: "Android 8.0+",
    sdkRange: "minSdk 26 / targetSdk 37",
    status: "Released",
    apkSize: "2.8 MB",
    apkDownloadUrl: siteConfig.stackOrStopApkPath,
    playUrl: "/play/stack-or-stop/index.html",
    certSha256: "D3:FB:82:CD:74:BD:5D:DE:DF:46:F1:C6:78:A2:18:7C:46:58:3A:D5:94:3D:98:D0:C6:9E:60:A9:4B:F6:8D:B5",
    certOwner: "CN=Zenkaimaster, OU=Games, O=Zenkaimaster, L=India, ST=IN, C=IN",
    fileSha256: "d67e3d40e1cbe4413a9d713f3e73742695baba4f9fb5b3583b9d17fed73051c0",
    uptodownUrl: siteConfig.stackOrStopUptodownUrl,
    permissions: ["android.permission.VIBRATE"],
    privacySummary: "100% offline. No internet permission, zero ads, zero in-app purchases, zero tracking.",
    summary:
      "One-thumb portrait stacking arcade game with a push-your-luck twist: drop sliding floors, earn width repairs on three consecutive Perfect drops, and decide every five floors whether to bank coins or push your multiplier up to 5x across 26 themed worlds, daily challenges, and 30 trophies.",
    detailRoute: "/games/stack-or-stop",
    icon: "/images/stack-or-stop/app_icon_512.webp",
    featureGraphic: "/images/stack-or-stop/feature_graphic_1024x500.webp",
    screenshots: [
      {
        src: "/images/stack-or-stop/app_screenshot_1.webp",
        alt: "Stack or Stop home screen in Cat Town showing daily challenge, best height, coins, and trophies",
        caption: "Home screen in Cat Town with today's daily challenge, best height record, coins, and trophies.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_2.webp",
        alt: "One-tap tower stacking gameplay in the Jungle theme",
        caption: "One-tap stacking in the Jungle: land a Perfect drop to keep width and trigger width repairs.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_3.webp",
        alt: "Stack or Stop 5-floor checkpoint screen on Moon Base offering Collect or Keep Building",
        caption: "Checkpoint on Moon Base: bank earned coins or risk Keep Building for a higher multiplier.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_4.webp",
        alt: "Daily Challenge goal screen in the Volcano world with streak counter",
        caption: "Daily challenge in Volcano with rotating daily goals, bonus coins, and streak tracking.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_5.webp",
        alt: "Candy Hills coin collection and trophy reward confirmation",
        caption: "Coins banked safely at a Candy Hills checkpoint alongside a newly earned trophy.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_6.webp",
        alt: "Stack or Stop 30 Trophies screen displaying progress bars and lifetime stats",
        caption: "30 milestone trophies paying coin rewards with progress tracking and lifetime run stats.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_7.webp",
        alt: "26 themed worlds gallery showing Midnight, Cat Town, Jungle, Moon Base, and coin-earned themes",
        caption: "26 themed worlds earned with coins or rotated automatically during gameplay.",
        width: 680,
        height: 1511,
      },
      {
        src: "/images/stack-or-stop/app_screenshot_8.webp",
        alt: "Theme shuffle transitioning into a new world at checkpoint",
        caption: "Theme shuffle switching worlds automatically at run start and every five-floor checkpoint.",
        width: 680,
        height: 1511,
      },
    ],
    highlights: [
      "Checkpoints every 5 floors to bank coins safely or push multiplier up to 5x",
      "26 themed worlds with distinct floor art, scenery, and ambient theme shuffle",
      "Daily challenge streaks and 30 coin-paying milestone trophies",
      "2.8 MB signed APK (v1.0.1) running 100% offline with VIBRATE-only permission",
    ],
  },
  {
    id: "manga",
    name: "Zen Manga",
    subtitle: "Manga Reader for Android",
    category: "Reading",
    packageId: "com.zenkaimaster.manga",
    version: "1.0",
    platform: "Android 7.0+",
    sdkRange: "minSdk 24 / targetSdk 36",
    status: "Released",
    apkSize: "70.5 MB",
    // 70 MB is too large to keep in the site repository, so this one downloads from Uptodown
    apkDownloadUrl: null,
    certSha256: "9E:86:BA:1C:49:F2:CA:9C:3E:B5:87:F3:23:6A:E9:36:E4:07:FD:CA:56:CE:AA:27:61:F0:1E:CC:F6:C1:E8:7D",
    certOwner: "CN=zenkai master, OU=zenkaimaster, O=zenkaimaster, L=unknown, ST=unknown, C=91",
    fileSha256: null,
    uptodownUrl: siteConfig.mangaUptodownUrl,
    permissions: ["android.permission.INTERNET"],
    privacySummary: "Zero ad SDKs. Reading progress, library shelves, streaks, and offline chapters stay local on device.",
    summary:
      "Android manga discovery and reading application built with React Native and NativeWind, supporting dual catalog providers (MangaDex and Consumet), vertical scroll and paged reader modes, zoom and Data Saver image toggles, offline chapter downloads, and local streak statistics.",
    detailRoute: "/apps/zen-manga",
    icon: "/images/manga/app_icon_512.webp",
    featureGraphic: "/images/manga/feature_graphic_1024x500.webp",
    screenshots: [
      {
        src: "/images/manga/app_screenshot_1.webp",
        alt: "Zen Manga home discovery feed with trending carousel, genre chips, and latest updates",
        caption: "Home discovery feed with genre filters, Surprise Me lookup, and latest updates.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/manga/app_screenshot_2.webp",
        alt: "Zen Manga title detail view with source server switcher, chapter count, and bookmark toggle",
        caption: "Manga details with source server switcher, synopsis, and library bookmarking.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/manga/app_screenshot_3.webp",
        alt: "Zen Manga chapter reader displaying high-contrast vertical manga pages and layout controls",
        caption: "Chapter reader supporting vertical scroll, horizontal paging, zoom, and offline chapters.",
        width: 680,
        height: 1520,
      },
      {
        src: "/images/manga/app_screenshot_4.webp",
        alt: "Zen Manga search modal filtering manga titles by reading status and popularity",
        caption: "Live catalog search with status filters and sorting options.",
        width: 680,
        height: 1520,
      },
    ],
    highlights: [
      "Vertical webtoon scroll and horizontal page-flip reader with Data Saver option",
      "Local chapter downloads via AsyncStorage for disconnected reading",
      "Library shelves (Reading, Plan to Read, Completed), streaks, and Safe Mode toggle",
    ],
  },
  {
    id: "frostpine-plow",
    name: "Frostpine Plow",
    subtitle: "Cozy 3D Snow-Plowing Game",
    category: "Games",
    packageId: "com.frostpine.plow",
    version: "1.0",
    platform: "Android 8.0+ (landscape)",
    sdkRange: "minSdk 26 / targetSdk 37",
    status: "Released",
    apkSize: "2.2 MB",
    apkDownloadUrl: siteConfig.frostpinePlowApkPath,
    certSha256: "CD:8C:B5:22:38:B0:BC:43:D4:83:D4:2B:C6:DB:34:4C:83:C0:1B:CC:8B:63:0E:7C:E9:6E:C8:AC:B4:8D:E1:50",
    certOwner: "CN=Frostpine Plow",
    fileSha256: "7425efda1170214339d0ac13d0a98714815cd762d5f3efbb80be7567ff8f3ffa",
    uptodownUrl: siteConfig.frostpinePlowUptodownUrl,
    permissions: ["android.permission.INTERNET", "android.permission.VIBRATE"],
    privacySummary:
      "Plays fully offline from files inside the app. No ads, no in-app purchases, no account and no data collection; progress stays on the device.",
    summary:
      "Cozy 3D snow-plowing game across 20 towns in one open world. Drive a red plow truck, clear snowy streets and chain drift combos, then park, explore on foot in third- or first-person view, and bargain with villagers over everyday chores through day, night and seven kinds of weather.",
    detailRoute: "/games/frostpine-plow",
    icon: "/images/frostpine-plow/app_icon_512.webp",
    featureGraphic: "/images/frostpine-plow/feature_graphic.svg",
    screenshots: [],
    highlights: [
      "20 towns in one open world, from alpine villages to harbors, canals and canyons",
      "Day and night cycle with winter, blizzard, monsoon, autumn, spring, summer and aurora weather",
      "Fuel, warmth, food and energy to manage, with garages and cafés along the way",
      "Truck upgrades, paint jobs and gadgets like the salt spreader, plus Levels, Free Play, Race and Endless modes",
    ],
  },
];
