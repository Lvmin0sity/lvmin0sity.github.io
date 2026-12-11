import { Aperture, BookOpen, Compass, MapPin, Orbit, Plus, Sparkle, Telescope } from "lucide-react";
import Header from "@/components/Header";
import OrbitalStudy from "@/components/OrbitalStudy";
import Constellation from "@/components/Constellation";
import Technology from "@/components/Technology";
import Culture from "@/components/Culture";
import WaveStudy from "@/components/WaveStudy";
import { Star } from "@/components/Star";
import { navigation, site } from "@/content/site";

export default function Home() {
  const show = site.visibility;
  const links: { id: string; label: string }[] = navigation.filter(({ id }) => show[id]);
  if (!show.thinking && show.curious) links.push({ id: "curious", label: "Fieldnotes" });
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header name={site.name} links={links} />
      <main id="main-content" tabIndex={-1}>
        {!show.hero && <h1 className="sr-only">{site.name}</h1>}
        {show.hero && <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="shell hero-layout">
            <div className="hero-copy">
              <div className="hero-label"><span aria-hidden="true" />{site.hero.label}</div>
              <h1 id="hero-title">{site.name}<span className="name-period" aria-hidden="true">.</span></h1>
              <p className="hero-intro">{site.hero.introduction}</p>
              <div className="personal-meta">
                <span><MapPin size={15} aria-hidden="true" />{site.location}</span>
                {show.identity && <><i aria-hidden="true" /><span><Sparkle size={15} aria-hidden="true" />{site.identity.pronouns}</span></>}
              </div>
              {show.constellation && <a className="explore-link" href="#constellation"><Orbit size={17} strokeWidth={1.5} aria-hidden="true" />Explore my constellation</a>}
            </div>
            <figure className="hero-figure" aria-label="Orbital study, an illustration of a pearl sphere and intersecting orbits">
              <OrbitalStudy />
              <figcaption className="orbit-caption">
                <details>
                  <summary><span aria-hidden="true" />Orbital study <Plus size={12} aria-hidden="true" /></summary>
                  <div className="orbital-note"><strong>Kepler’s third law</strong><span className="orbital-formula">T² ∝ a³</span><p>For bodies orbiting the same star, the square of the period is proportional to the cube of the semi-major axis.</p></div>
                </details>
              </figcaption>
            </figure>
          </div>
        </section>}

        {show.about && <section className="shell about-section section-space" id="about" tabIndex={-1} aria-labelledby="about-heading">
          <div className="intro-spread">
            <div className="intro-title">
              <p className="eyebrow"><BookOpen size={15} aria-hidden="true" />Introduction</p>
              <h2 id="about-heading">About me</h2>
              <WaveStudy />
            </div>
            <div className="about-copy">{site.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>}

        {show.constellation && <section id="constellation" tabIndex={-1} className="atlas-section ruled-section section-space" aria-labelledby="knowledge-heading">
          <div className="shell">
            <div className="section-heading">
              <div><p className="eyebrow"><Orbit size={15} aria-hidden="true" />Intellectual interests</p><h2 id="knowledge-heading">A constellation of ideas</h2></div>
              <p className="section-aside">Select a topic to explore the questions and connections that draw me to it.</p>
            </div>
            <Constellation map={site.constellation} />
          </div>
        </section>}

        {show.technology && <Technology content={site.hardware} />}
        {show.culture && <Culture content={site.culture} />}

        {(show.thinking || show.identity) && <div className="note-band ruled-section"><div className="shell note-layout section-space">
          {show.thinking && <section id="thinking" tabIndex={-1} className="reflection" aria-labelledby="thinking-heading">
            <p className="eyebrow"><Aperture size={15} aria-hidden="true" />Fieldnotes</p>
            <h2 id="thinking-heading">How I think</h2>
            <div className="prose">{site.thinking.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </section>}
          {show.identity && <section className="identity-note" id="identity" tabIndex={-1} aria-labelledby="identity-heading">
            <h2 id="identity-heading"><Star size={17} />Personal identity</h2>
            <details><summary>On identity and expression <Plus className="disclosure-plus" size={17} aria-hidden="true" /></summary>
              <p>{site.identity.text}</p>
            </details>
          </section>}
        </div></div>}

        {show.curious && <section id="curious" tabIndex={-1} className="shell section-space curiosity" aria-labelledby="curious-heading">
          <div><p className="eyebrow"><Telescope size={16} aria-hidden="true" />Open questions</p><h2 id="curious-heading">Currently curious about</h2></div>
          <ul>{site.curious.map((item) => <li key={item}><span aria-hidden="true" />{item}</li>)}</ul>
        </section>}
      </main>
      {show.footer && <footer className="site-footer"><div className="shell footer-row">
        <a className="wordmark" href="#top"><Star size={22} /><span>{site.name}</span><span className="sr-only">, back to top</span></a>
        <p>{site.footer}</p>
        {site.socialLinks.length > 0 && <nav aria-label="Social links">{site.socialLinks.map((link) => <a key={link.url} href={link.url}>{link.label}</a>)}</nav>}
        <a className="back-top" href="#top"><Compass size={15} aria-hidden="true" />Back to top</a>
      </div></footer>}
    </div>
  );
}
