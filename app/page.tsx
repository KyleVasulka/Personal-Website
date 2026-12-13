import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer, SocialLinks } from "@/components/footer";
import { Landscape } from "@/components/landscape";
import { Pixels } from "@/components/pixel-art";
import { ProjectCard } from "@/components/project-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { featured } from "@/lib/featured";

function Hero() {
  return (
    <section className="hero" data-nav="Home" aria-labelledby="hero-title">
      <Landscape />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="greeting">
            <Pixels shape="wave" /> Hey, I’m
          </p>
          <h1 id="hero-title">
            Kyle Vasulka
            <span className="period" />
          </h1>
          <p className="intro">
            AI product builder, creative technologist, and cofounder of{" "}
            <a href="https://timesurgelabs.com/">TimeSurgeLabs</a>.
          </p>
          <div className="actions">
            <a className="button primary" href="#work">
              View work <ArrowDown />
            </a>
            <a className="button secondary" href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <SocialLinks />
        </div>
      </div>
      <a className="scroll-cue" href="#work" aria-label="Scroll to selected work">
        <Pixels shape="down" />
      </a>
    </section>
  );
}

function Work() {
  return (
    <section className="wrap work" id="work" data-nav="Work" aria-labelledby="work-title">
      <h2 id="work-title">
        <Pixels shape="star" />
        Selected work
      </h2>
      <Link className="text-link" href="/projects">
        View all projects <ArrowRight />
      </Link>
      <div className="work-grid">
        {featured.map((item) => (
          <ProjectCard key={item.slug} item={item} category={item.category} />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="wrap about" id="about" data-nav="About" aria-labelledby="about-title">
      <div data-reveal>
        <h2 id="about-title">
          <Pixels shape="star" />
          About me
        </h2>
        <p>
          I got my start building competition robots in high school. In college, I worked on a
          spacesuit interface for <Link href="/projects/nasa-suits">NASA SUITS</Link>. These days I
          build apps with AI at <a href="https://timesurgelabs.com/">TimeSurgeLabs</a>, the software
          studio I cofounded.
        </p>
        <p>
          I like building tools for the things I’m curious about. That’s led me to a piano that lets
          you shape individual notes, a manga generator, and a way to fly drones in 3D formations.
        </p>
        <Link className="text-link" href="/projects">
          Explore my projects <ArrowRight />
        </Link>
      </div>
      <Image
        alt="Pixel illustration of Kyle tinkering with his robot at a workbench"
        width={1448}
        height={1086}
        src="/art/about.webp"
        sizes="(max-width: 760px) 90vw, (max-width: 1440px) 42vw, 620px"
        data-reveal
      />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <main>
        <Hero />
        <Work />
        <About />
      </main>
      <Footer />
    </>
  );
}
