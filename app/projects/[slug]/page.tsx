import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HarmonicDemo } from "@/components/harmonic-demo";
import { ProjectCard, ProjectCover } from "@/components/project-card";
import { getProjectBySlug, getRelatedProjects, projects } from "@/lib/projects";
import { featured } from "@/lib/featured";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found | Kyle Vasulka" };
  return {
    title: `${project.name} | Kyle Vasulka`,
    description: project.description,
  };
}

function MangaCaseStudy() {
  return (
    <section className="demo-section">
      <h2>From premise to panels</h2>
      <p>
        I wanted to see if an AI agent could plan an entire manga and keep the story consistent
        across pages. Before drawing the first panel, the agent builds a reference library for the
        setting, cast, relationships, and plot. A change log tracks revisions as the story evolves.
      </p>
      <p>
        The agent outlines three chapters and breaks the first into scenes, dialogue, page layouts,
        and panel scripts. Those plans become storyboards and, finally, full-color pages.
      </p>
      <video
        controls
        playsInline
        preload="none"
        poster="/Manga/project_hero.png"
        aria-label="Manga generator explainer"
        src="/Manga/manga-generator-explainer.mp4"
      />
      <details>
        <summary>View the full generation workflow</summary>
        <Image
          alt="Steps from project setup through character design, story planning, and page rendering"
          height={1536}
          width={1024}
          src="/Manga/manga-creation-workflow.png"
        />
      </details>
      <h2>Reading the result</h2>
      <p>
        Each story lives in its own folder with a cover, a description, and pages grouped by
        chapter. The reader turns those folders into a library and saves your place in the URL. You
        can scroll, zoom, and pan across the artwork on a phone or desktop.
      </p>
      <div className="manga-strip" aria-label="Sample pages from Reborn Again">
        {Array.from({ length: 6 }, (_, i) => (
          <Link key={i} href={`/manga?story=RebornAgain1&page=${i + 1}`}>
            <Image
              alt={`Read Reborn Again from page ${i + 1}`}
              height={1536}
              width={1024}
              sizes="(max-width: 760px) 50vw, 240px"
              src={`/Manga/RebornAgain1/Chapter%201/chapter_1_page_0${i + 1}.png`}
            />
          </Link>
        ))}
      </div>
      <Link href="/manga" className="text-link">
        Browse the manga library <ArrowUpRight />
      </Link>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);
  const feature = featured.find((item) => item.slug === slug);
  const manga = slug === "manga-generator-and-viewer";
  const piano = slug === "harmonic-piano";
  const title = piano ? "Harmonic Piano" : project.name;

  return (
    <>
      <Link href="/projects" className="project-back-link">
        <ArrowLeft /> All projects
      </Link>
      <article>
        <header className="project-head">
          <div>
            <p className="kicker">{feature?.category ?? project.sectionPeriod}</p>
            <h1>
              {title}
              <span className="period" />
            </h1>
            <p>{project.description}</p>
            {project.href && (
              <div className="actions">
                <a href={project.href} className="button primary">
                  {manga ? "Open manga library" : piano ? "Watch demo" : "View project"}{" "}
                  <ArrowUpRight />
                </a>
                {project.secondaryHref && (
                  <a className="button secondary" href={project.secondaryHref}>
                    {project.secondaryLabel} <ArrowUpRight />
                  </a>
                )}
              </div>
            )}
          </div>
          <ProjectCover slug={slug} large />
        </header>
        <dl className="specs">
          <div>
            <dt>Technology</dt>
            <dd>{project.techStack.join(" · ")}</dd>
          </div>
          <div>
            <dt>Use cases</dt>
            <dd>{project.useCases.join(" · ")}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
        </dl>
        {manga && <MangaCaseStudy />}
        {piano && <HarmonicDemo />}
      </article>
      <section className="related">
        <h2>Related projects</h2>
        <div className="work-grid">
          {related.map((item) => (
            <ProjectCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}
