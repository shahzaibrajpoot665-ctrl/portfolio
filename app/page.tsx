import Link from "next/link";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  FileText,
  Globe2,
} from "lucide-react";
import { profile } from "./data";
import { pageMeta, Schema, person } from "./seo";
import { Portrait } from "./ui/portrait";
import { Clock, CopyEmail, Expertise } from "./ui/controls";
import { Motion } from "./ui/motion";
import { Gallery } from "./ui/gallery";
import { Mark } from "./ui/header";

export const metadata = pageMeta(
  "Shahzaib Ali — App & Web Developer",
  "Explore Shahzaib Ali’s portfolio of full-stack web platforms and cross-platform mobile apps, from language learning to e-commerce.",
  "/",
);
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="stage">
          <div className="hero-copy">
            <p className="kicker">{profile.role}</p>
            <h1>
              <span>
                <b>Building digital</b>
              </span>{" "}
              <span>
                <b>experiences</b>
              </span>{" "}
              <span>
                <b>
                  that <em>work.</em>
                </b>
              </span>
            </h1>
            <p className="lead">
              I’m <strong>{profile.name}</strong>. Since 2023, I’ve built
              full-stack web platforms and cross-platform mobile apps.
            </p>
            <div className="actions">
              <a className="pill primary magnetic" href="#projects">
                Explore My Work <ArrowDownRight size={19} />
              </a>
              <Link className="pill magnetic" href="/resume">
                <FileText size={18} />
                View Resume
              </Link>
            </div>
          </div>
          <Portrait />
        </div>
        <div className="hero-foot flex justify-between items-center">
          <a className="scroll-link" href="#about">
            <span>
              <ArrowDown size={16} />
            </span>
            Scroll to explore
          </a>
          <div className="flex items-center gap-3">
            <Globe2 size={16} />
            {profile.location}
            <Clock />
          </div>
        </div>
      </div>
    </section>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="kicker">{children}</h2>;
}
export default function Home() {
  return (
    <main id="main">
      <Schema value={{ "@type": "ProfilePage", mainEntity: person }} />
      <Motion />
      <Hero />
      <section id="about" className="wrap block-section editorial">
        <Label>01 / About me</Label>
        <div>
          <p className="manifesto">
            {[
              "I start with a conversation.",
              " What does the client need,",
              " and what should feel effortless",
              " for the person using the product?",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
          <div className="about-copy">
            <p>
              Since 2023, I’ve worked with clients to turn those answers into
              full-stack web platforms and cross-platform mobile apps. My
              projects range from student study tools to kitchen operations and
              online shopping.
            </p>
            <p>
              I design the screens people use, connect them to APIs and tune how
              the product performs. I’m based in {profile.location}, and speak
              English, Urdu and Punjabi.
            </p>
          </div>
        </div>
      </section>
      <section id="expertise" className="wrap block-section">
        <Label>02 / Expertise</Label>
        <h3 className="display">
          The build lab<em>.</em>
        </h3>
        <Expertise />
      </section>
      <section id="projects" className="wrap block-section">
        <Label>03 / Projects</Label>
        <Gallery />
      </section>
      <section id="experience" className="wrap block-section editorial">
        <div>
          <Label>04 / Experience</Label>
          <h3 className="display">
            My path<em>.</em>
          </h3>
        </div>
        <div className="history">
          <div className="track" />
          <article>
            <small>{profile.years}</small>
            <h3>{profile.role}</h3>
            {profile.experience.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </article>
          {profile.education.map(([date, title, school]) => (
            <article key={title}>
              <small>{date} / Education</small>
              <h3>{title}</h3>
              <p>{school}</p>
            </article>
          ))}
        </div>
      </section>
      <footer id="contact">
        <div className="wrap">
          <Label>05 / Contact</Label>
          <h3 className="display">
            Let’s build something
            <br />
            <em>meaningful.</em>
          </h3>
          <div className="contact-row">
            <div className="flex items-center gap-2">
              <a className="mail" href={"mailto:" + profile.email}>
                {profile.email}
                <ArrowUpRight />
              </a>
              <CopyEmail />
            </div>
            <Link className="pill" href="/resume">
              <FileText size={18} /> View Resume
            </Link>
          </div>
          <div className="end flex items-center justify-between">
            <span className="flex gap-4 items-center">
              <Mark />© {profile.name}
            </span>
            <a href="#home">
              Back to top <ArrowUp size={17} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
