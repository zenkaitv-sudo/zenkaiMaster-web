export interface PublisherConfig {
  readonly organizationName: string;
  readonly organizationAltName: string;
  readonly studioMarkJp: string;
  readonly uptodownHandle: string;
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
  readonly privacyPolicyEffectiveDate: string;
  readonly locationLabel: string;
}

// centralized publisher configuration keeping live download paths and optional store urls in one place
export const siteConfig: PublisherConfig = {
  organizationName: "Zenkaimaster",
  organizationAltName: "zenkai master",
  studioMarkJp: "全開マスター",
  uptodownHandle: "zenkaitv",
  packageNamespace: "com.zenkaimaster.*",
  domainUrl: "https://zenkaimaster.com",
  supportEmail: "support@zenkaimaster.com",
  uptodownProfileUrl: null,
  vaultGhostUptodownUrl: null,
  stackOrStopUptodownUrl: null,
  mangaUptodownUrl: null,
  // set once Frostpine Plow is live on Uptodown; the site then shows the store link
  frostpinePlowUptodownUrl: null,
  vaultGhostApkPath: "/downloads/VaultGhost-v1.0.0-release.apk",
  stackOrStopApkPath: "/downloads/StackOrStop-v1.0.1-release.apk",
  privacyPolicyEffectiveDate: "December 15, 2026",
  locationLabel: "India",
};
