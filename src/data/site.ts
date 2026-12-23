export interface PublisherConfig {
  readonly organizationName: string;
  readonly organizationAltName: string;
  readonly studioMarkJp: string;
  readonly uptodownHandle: string;
  readonly uptodownDisplayName: string;
  readonly packageNamespace: string;
  readonly domainUrl: string;
  readonly supportEmail: string;
  readonly uptodownProfileUrl: string | null;
  readonly vaultGhostUptodownUrl: string | null;
  readonly stackOrStopUptodownUrl: string | null;
  readonly mangaUptodownUrl: string | null;
  readonly frostpinePlowUptodownUrl: string | null;
  readonly vaultGhostApkPath: string;
  readonly stackOrStopApkPath: string;
  readonly frostpinePlowApkPath: string;
  readonly privacyPolicyEffectiveDate: string;
  readonly locationLabel: string;
}

// centralized publisher configuration keeping live download paths and store urls in one place
export const siteConfig: PublisherConfig = {
  organizationName: "Zenkaimaster",
  organizationAltName: "zenkai master",
  studioMarkJp: "全開マスター",
  uptodownHandle: "zenkaitv",
  uptodownDisplayName: "MasterZenkaitv",
  packageNamespace: "com.zenkaimaster.*",
  domainUrl: "https://zenkaimaster.com",
  supportEmail: "support@zenkaimaster.com",
  // live listings, checked on Uptodown on December 23, 2026
  uptodownProfileUrl: "https://en.uptodown.com/developer/zenkaitv",
  vaultGhostUptodownUrl: "https://vault-ghost.en.uptodown.com/android",
  stackOrStopUptodownUrl: "https://stack-or-stop.en.uptodown.com/android",
  mangaUptodownUrl: "https://zen-manga.en.uptodown.com/android",
  frostpinePlowUptodownUrl: "https://frostpine-plow.en.uptodown.com/android",
  vaultGhostApkPath: "/downloads/VaultGhost-v1.0.0-release.apk",
  stackOrStopApkPath: "/downloads/StackOrStop-v1.0.1-release.apk",
  frostpinePlowApkPath: "/downloads/FrostpinePlow-v1.0-release.apk",
  privacyPolicyEffectiveDate: "December 15, 2026",
  locationLabel: "India",
};
