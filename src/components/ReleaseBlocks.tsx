import { ArrowUpRight, Download } from "lucide-react";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { getAppWorld } from "@/components/ui";
import type { ZenkaiApp } from "@/data/catalog";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface ReleaseBlockProps {
  readonly app: ZenkaiApp;
  readonly className?: string;
}

const cardClass =
  "group relative isolate flex min-h-[13rem] flex-col overflow-hidden rounded-[1.25rem] border border-[rgba(245,244,239,0.16)] bg-[rgba(10,11,14,0.35)] p-6 text-left backdrop-blur-sm transition-[border-color,color] duration-500 hover:border-transparent hover:text-[#0A0B0E] sm:p-7";

// the two ways to get a release: the signed APK hosted here, and the Uptodown listing
export function DownloadOptions({ app, className }: ReleaseBlockProps) {
  const world = getAppWorld(app.id);
  const fileName = app.apkDownloadUrl?.split("/").pop() ?? "";

  return (
    <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", className)}>
      {app.apkDownloadUrl && (
        <a href={app.apkDownloadUrl} download className={cardClass}>
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
            style={{ backgroundColor: world.accent }}
          />
          <span className="flex items-start justify-between gap-4">
            <span className="text-[12px] opacity-60">From this website</span>
            <Download
              size={22}
              aria-hidden="true"
              className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1"
            />
          </span>
          <span className="editorial-heading mt-auto block pt-8 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold">
            Download the APK
          </span>
          <span className="mt-2 block text-[14px] opacity-70">
            {fileName}, {app.apkSize}
          </span>
        </a>
      )}

      {app.uptodownUrl && (
        <a href={app.uptodownUrl} target="_blank" rel="noopener noreferrer" className={cardClass}>
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
          />
          <span className="flex items-start justify-between gap-4">
            <span className="text-[12px] opacity-60">On Uptodown</span>
            <ArrowUpRight
              size={24}
              aria-hidden="true"
              className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
          <span className="editorial-heading mt-auto block pt-8 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold">
            Get it on Uptodown
          </span>
          <span className="mt-2 block text-[14px] opacity-70">
            Published by {siteConfig.uptodownDisplayName}
            {app.apkDownloadUrl ? "" : `, ${app.apkSize}`}
          </span>
        </a>
      )}
    </div>
  );
}

// plain release facts; fingerprints are labelled for what they are
export function ReleaseDetails({ app, className }: ReleaseBlockProps) {
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Package", value: <code className="code-token">{app.packageId}</code> },
    { label: "Version", value: `v${app.version}` },
    { label: "Android", value: `${app.platform}, ${app.sdkRange}` },
    {
      label: "Permissions",
      value: (
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          {app.permissions.map((perm) => (
            <code key={perm} className="code-token">
              {perm.replace("android.permission.", "")}
            </code>
          ))}
        </span>
      ),
    },
  ];

  if (app.certOwner) {
    rows.push({ label: "Signed by", value: <code className="code-token">{app.certOwner}</code> });
  }

  return (
    <dl className={cn("border-t border-[var(--line)]", className)}>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-4 sm:grid-cols-3 sm:gap-6">
          <dt className="text-[14px] text-[var(--muted)]">{row.label}</dt>
          <dd className="text-[15px] text-[var(--ink)] sm:col-span-2">{row.value}</dd>
        </div>
      ))}
      {app.certSha256 && (
        <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-4 sm:grid-cols-3 sm:gap-6">
          <dt className="text-[14px] text-[var(--muted)]">Signing certificate SHA-256</dt>
          <dd className="flex flex-col items-start gap-2 sm:col-span-2">
            <code className="code-token text-[13px] leading-relaxed text-[var(--ink)]">{app.certSha256}</code>
            <CopyChecksumButton value={app.certSha256} />
          </dd>
        </div>
      )}
      {app.fileSha256 && (
        <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-4 sm:grid-cols-3 sm:gap-6">
          <dt className="text-[14px] text-[var(--muted)]">APK file SHA-256</dt>
          <dd className="flex flex-col items-start gap-2 sm:col-span-2">
            <code className="code-token text-[13px] leading-relaxed text-[var(--ink)]">{app.fileSha256}</code>
            <CopyChecksumButton value={app.fileSha256} />
          </dd>
        </div>
      )}
    </dl>
  );
}
