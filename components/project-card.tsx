import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featured } from "@/lib/featured";
import type { Project } from "@/lib/projects";
import { CoverDetails } from "./cover-details";
import { ProjectLoop } from "./project-loop";

const loops = new Set([
  "manga-generator-and-viewer",
  "timesurgelabs",
  "promptproxy",
  "videoq",
  "harmonic-piano",
  "aiplaysmoonlander",
  "twitch-tools",
  "codeshot",
  "manimator",
  "dndsummarizer",
  "ivy",
  "heroes-of-the-swarm",
  "soldar",
  "pathfindar",
  "mobile-mouse",
  "ar-knights-tour",
  "visual-music-assistant",
  "carid",
]);

type CoverProps = { slug: string; large?: boolean; compact?: boolean };

export function ProjectCover({ slug, large = false, compact = false }: CoverProps) {
  const animated = !compact && loops.has(slug);
  const artwork = featured.find((item) => item.slug === slug)?.art;
  return (
    <div className="cover" aria-hidden="true">
      <div className="cover-scene">
        <Image
          src={animated ? `/motion/${slug}.webp` : (artwork ?? `/art/projects/${slug}.webp`)}
          alt=""
          width={animated ? 704 : artwork ? 1586 : 544}
          height={animated ? 440 : artwork ? 992 : 340}
          unoptimized={animated || !artwork}
          preload={large}
          sizes={
            large
              ? "(max-width: 760px) 90vw, 42vw"
              : "(max-width: 760px) 90vw, (max-width: 1440px) 30vw, 416px"
          }
        />
        {animated ? <ProjectLoop key={slug} slug={slug} /> : <CoverDetails slug={slug} />}
      </div>
    </div>
  );
}

type CardProps = {
  item: Pick<Project, "slug" | "name" | "description" | "href">;
  category?: string;
  showDemo?: boolean;
  compact?: boolean;
};

export function ProjectCard({ item, category, showDemo, compact }: CardProps) {
  return (
    <article className="project-card" data-reveal={category ? "" : undefined}>
      <Link className="work-card" prefetch={false} href={`/projects/${item.slug}`}>
        <ProjectCover slug={item.slug} compact={compact} />
        <div className="card-copy">
          {category && <p className="kicker">{category}</p>}
          <h3>
            {item.name} <ArrowUpRight aria-hidden="true" />
          </h3>
          <p>{item.description}</p>
        </div>
      </Link>
      {showDemo && item.href && (
        <a className="demo-link" href={item.href} aria-label={`Open ${item.name} demo`}>
          Demo <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
