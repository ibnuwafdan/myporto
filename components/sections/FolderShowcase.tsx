import Link from "next/link";
import type { SampleProject } from "@/lib/sample-projects";
import type { PortfolioMilestone } from "@/lib/projects-data";

interface FolderShowcaseProps {
  projects: SampleProject[];
  certificates?: PortfolioMilestone[];
  awards?: PortfolioMilestone[];
}

function resolveImg(url: string | null | undefined) {
  if (!url) return null;
  if (url.startsWith("http") || url.startsWith("/")) return url;
  return `/${url}`;
}

export default function FolderShowcase({
  projects,
  certificates = [],
  awards = [],
}: FolderShowcaseProps) {
  const projectThumbs = projects
    .map((p) => resolveImg(p.image_url))
    .filter((u): u is string => Boolean(u))
    .slice(0, 3);

  const certificateThumbs = certificates
    .map((c) => resolveImg(c.image_url))
    .filter((u): u is string => Boolean(u))
    .slice(0, 3);

  const awardThumbs = awards
    .map((a) => resolveImg(a.image_url))
    .filter((u): u is string => Boolean(u))
    .slice(0, 3);

  const folders = [
    {
      label: "Projects",
      href: "/#proyek",
      thumbnails: projectThumbs,
      fitClass: "bg-cover bg-center bg-[var(--bg-subtle)]",
    },
    {
      label: "Certificates",
      href: "/#sertifikat",
      thumbnails: certificateThumbs.length > 0 ? certificateThumbs : projectThumbs,
      fitClass: "bg-contain bg-no-repeat bg-center bg-white",
    },
    {
      label: "Awards",
      href: "/#penghargaan",
      thumbnails: awardThumbs.length > 0 ? awardThumbs : projectThumbs,
      fitClass: "bg-cover bg-center bg-[var(--bg-subtle)]",
    },
  ];

  return (
    <div className="grid sm:grid-cols-3 gap-8 pt-12 max-w-4xl mx-auto">
      {folders.map((folder) => (
        <Link
          key={folder.label}
          href={folder.href}
          className="group relative block pt-16 focus-visible:outline-none"
        >
          {/* Back Folder Tab */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 h-8 w-32 rounded-t-2xl border border-b-0 border-[var(--border-hairline)] bg-[var(--bg-subtle)] transition-colors group-hover:border-blue-500/60"
          />

          {/* Back Folder Plate */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-12 bottom-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
          />

          {/* Preview Cards Pulled Out Above the Folder Pocket */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-0 z-30 flex items-end justify-center transition-transform duration-300 ease-out group-hover:-translate-y-3 group-hover:scale-[1.04] group-focus-visible:-translate-y-3"
          >
            {folder.thumbnails.map((src, idx) => {
              const total = folder.thumbnails.length;
              const tiltClass =
                total === 2
                  ? idx === 0
                    ? "-rotate-6 -mr-3 translate-y-1.5 group-hover:-rotate-12"
                    : "rotate-6 -ml-3 translate-y-1.5 group-hover:rotate-12 z-10"
                  : idx === 0
                    ? "-rotate-6 -mr-5 translate-y-2 group-hover:-rotate-12"
                    : idx === 2
                      ? "rotate-6 -ml-5 translate-y-2 group-hover:rotate-12"
                      : "z-10 -translate-y-1";

              return (
                <div
                  key={`${folder.label}-${idx}`}
                  className={`h-24 w-28 sm:w-32 rounded-xl border border-[var(--border-strong)] shadow-[0_12px_26px_rgba(0,0,0,0.35)] transition-transform duration-300 ${folder.fitClass} ${tiltClass}`}
                  style={{ backgroundImage: `url(${src})` }}
                />
              );
            })}
          </div>

          {/* Front Glass Pocket */}
          <div className="relative z-20 mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-6 pt-14 pb-5 shadow-lg transition-all duration-300 group-hover:border-blue-500/65 group-hover:translate-y-0.5">
            <div className="flex items-end justify-between gap-3">
              <p className="text-lg font-bold text-[var(--ink-primary)]">{folder.label}</p>

              <span className="inline-flex h-10 w-12 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-mono tracking-widest text-[var(--ink-secondary)] group-hover:border-blue-500/70 group-hover:text-blue-500 transition-colors">
                ooo
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
