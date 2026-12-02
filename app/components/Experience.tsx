"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FormEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const navItems = [
  ["Home", "home"],
  ["Our approach", "approach"],
  ["Team", "team"],
  ["Gallery", "gallery"],
  ["Contact", "contact"],
] as const;

const approaches = [
  {
    title: "Scripted drama",
    text: "A story performed by us from start to finish, built around the situations your people recognise.",
  },
  {
    title: "Complete the performance",
    text: "We set the scene. Your participants step in, resolve the story and own the outcome.",
  },
  {
    title: "Role-play",
    text: "Practise difficult conversations with our actors in a safe space, without real-world consequences.",
  },
  {
    title: "Improvisational playback",
    text: "Participants share real stories. We spontaneously perform them back, creating room for reflection.",
  },
  {
    title: "Games",
    text: "Closer to a game than a play: active, disarming and designed to get everyone involved.",
  },
];

const formats = [
  {
    title: "In-person",
    text: "Live, charged, and precise — energy that only a shared room can achieve.",
    image: "/images/in-person.jpg",
  },
  {
    title: "Virtual",
    text: "Don't underestimate a screen. We've spent years making it come alive.",
    image: "/images/virtual.jpg",
  },
  {
    title: "Learning videos",
    text: "Built once. Watched anywhere, anytime.",
    image: "/images/learning.jpg",
  },
];

const team = [
  {
    name: "Sharanya Ramprakash",
    role: "Director, actor & playwright",
    image: "/images/sharanya.jpg",
    bio: "Sharanya designs theatre-based learning across DEIB, POSH and women at the workplace. She is a recipient of the Shankar Nag Theatre Award and a member of the Lincoln Center Directors Lab, New York.",
  },
  {
    name: "Swetanshu Bora",
    role: "Actor, playwright & director",
    image: "/images/swetanshu.jpg",
    bio: "Swetanshu specialises in organisation culture, public speaking, leadership presence and corporate communication. He trained under the Royal Court Theatre, UK, and is a Toto Funds the Arts Award winner.",
  },
  {
    name: "Sridhar Prasad",
    role: "Content, business & operations",
    image: "/images/sridhar.jpg",
    bio: "Sridhar brings global experience in learning and development, leadership, performance management and organisational strategy, alongside stage design and technical direction.",
  },
  {
    name: "Aswin Varrier",
    role: "Actor-facilitator & video solutions",
    image: "/images/aswin.jpg",
    bio: "Aswin is a Drama School Mumbai graduate and experienced actor-facilitator. He leads the quality of Dramanon's virtual and video-based solutions.",
  },
  {
    name: "Aparna Ponnappa",
    role: "Collaborator · PCC-level coach",
    image: "/images/aparna.jpg",
    bio: "Aparna brings experience across marketing, operations, HR and coaching. She facilitates workshops in leadership and performance management for diverse organisations.",
  },
  {
    name: "Subuhi Safvi",
    role: "Collaborator · Trauma & resilience coach",
    image: "/images/subuhi.jpg",
    bio: "Subuhi uses somatic, cognitive and spiritual practices to help people work through burnout, stress, anxiety and feeling overwhelmed.",
  },
  {
    name: "Veena S",
    role: "Collaborator · Rights activist",
    image: "/images/veena.jpg",
    bio: "Veena has worked for the rights of minorities, sex workers and LGBTQ+ communities for over 25 years, leading large-scale community rights movements across Karnataka.",
  },
];

const cases = [
  {
    title: "Culture eats strategy for breakfast!",
    type: "Culture & values",
    image: "/images/case-ey.jpg",
  },
  {
    title: "A Manager's Lens. A limited web series. Unlimited drama!",
    type: "Leadership development",
    image: "/images/case-tata.jpg",
  },
  {
    title: "Making space to ask for help.",
    type: "Employee wellbeing",
    image: "/images/case-wtw.webp",
  },
];

const gallery = [
  { image: "/images/gallery-3.jpg", alt: "Actors performing during a workplace learning intervention" },
  { image: "/images/gallery-2.jpg", alt: "Participants in a Dramanon in-person workshop" },
  { image: "/images/gallery-1.jpg", alt: "A Dramanon facilitator leading a theatre-based workplace session" },
  { image: "/images/gallery-4.jpg", alt: "A group participating in an interactive theatre exercise" },
  { image: "/images/gallery-5.jpg", alt: "A live Dramanon performance and discussion" },
  { image: "/images/gallery-6.jpg", alt: "Dramanon participants collaborating in a learning session" },
];

const legalContent = {
  privacy: {
    title: "Privacy Policy",
    text: "The contact form opens your email app. Your details are sent only when you choose to send the email. For any question about your information, contact info@dramanontheatre.com.",
  },
  terms: {
    title: "Terms & Conditions",
    text: "Programme scope, schedules and fees are agreed directly with each organisation before an intervention begins. Contact Dramanon to discuss your brief.",
  },
  cookies: {
    title: "Cookie Policy",
    text: "This website does not use analytics or marketing cookies. No personal information is stored by the website when you browse it.",
  },
};

type LegalKey = keyof typeof legalContent;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href="https://www.linkedin.com/in/dramanon-bangalore/" target="_blank" rel="noreferrer" aria-label="Dramanon on LinkedIn">
        in
      </a>
      <a href="https://www.instagram.com/dramanon_bengaluru/" target="_blank" rel="noreferrer" aria-label="Dramanon on Instagram">
        ig
      </a>
    </div>
  );
}

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Dramanon home">
      <span className="logo-mark">
        <Image src="/images/logo.jpg" alt="Dramatist Anonymous" fill sizes="58px" priority />
      </span>
      <span className="logo-word">Dramanon</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span />
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, transform: "translateY(-12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-12px)" }}
            transition={{ duration: 0.22 }}
          >
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, transform: "translateY(24px)" }}
      whileInView={reduced ? undefined : { opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transition = "transform 80ms ease-out";
    card.style.transform = `perspective(1000px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translate3d(0,-4px,0)`;
  };
  const reset = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.transition = "transform 320ms ease-out";
    event.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)";
  };
  return <article className={`tilt-card ${className}`} onPointerMove={move} onPointerLeave={reset}>{children}</article>;
}

const storySlides = [
  {
    title: "Tell us what you're dealing with",
    text: "A bias problem, a policy nobody read, first-time managers.",
    image: "/images/gallery-4.jpg",
    alt: "Participants discussing a workplace scenario",
  },
  {
    title: "Choose the right approach",
    text: "Use our existing library or build from scratch for your exact brief.",
    image: "/images/virtual.jpg",
    alt: "A virtual Dramanon learning session",
  },
  {
    title: "We deliver it live",
    text: "Disarming, alive, hard to sit through on autopilot.",
    image: "/images/gallery-5.jpg",
    alt: "A live Dramanon theatre-based learning session",
  },
];

function StorySlider() {
  const reduced = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % storySlides.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <div
      className="story-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="How Dramanon works"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setPaused(true); }}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          className="story-slide"
          key={storySlides[slide].title}
          initial={reduced ? false : { opacity: 0, transform: "translateX(36px)" }}
          animate={{ opacity: 1, transform: "translateX(0px)" }}
          exit={reduced ? undefined : { opacity: 0, transform: "translateX(-28px)" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="story-slide-copy">
            <h3>{storySlides[slide].title}</h3>
            <p>{storySlides[slide].text}</p>
          </div>
          <div className="story-slide-image">
            <Image src={storySlides[slide].image} alt={storySlides[slide].alt} fill sizes="100vw" />
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="story-slider-controls">
        <div className="story-slider-dots">
          {storySlides.map((item, index) => (
            <button
              key={item.title}
              className={slide === index ? "active" : ""}
              onClick={() => setSlide(index)}
              aria-label={`Show slide: ${item.title}`}
              aria-current={slide === index ? "true" : undefined}
            ><span /></button>
          ))}
        </div>
        <div className="story-slider-arrows">
          <button onClick={() => setSlide((slide - 1 + storySlides.length) % storySlides.length)} aria-label="Previous story slide"><Arrow /></button>
          <button onClick={() => setSlide((slide + 1) % storySlides.length)} aria-label="Next story slide"><Arrow /></button>
        </div>
      </div>
    </div>
  );
}

function HeroVideo() {
  const reduced = useReducedMotion();
  if (reduced) {
    return <Image className="hero-media" src="/images/hero-poster.jpg" alt="Dramanon theatre workshop" fill priority sizes="100vw" />;
  }
  return (
    <video
      className="hero-media"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/images/hero-poster.jpg"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/images/hero.mp4" type="video/mp4" />
    </video>
  );
}

function Footer({ onLegal }: { onLegal: (key: LegalKey) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Logo />
          <span>Theatre-based learning. Bengaluru.</span>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navItems.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="footer-contact">
          <a href="mailto:info@dramanontheatre.com">info@dramanontheatre.com</a>
          <a href="tel:+919741400177">+91 97414 00177</a>
        </div>
        <SocialLinks />
      </div>
      <div className="footer-bottom">
        <span>© 2026 Dramanon Bengaluru</span>
        <div className="legal-links">
          <button onClick={() => onLegal("privacy")}>Privacy Policy</button>
          <button onClick={() => onLegal("terms")}>Terms & Conditions</button>
          <button onClick={() => onLegal("cookies")}>Cookie Policy</button>
        </div>
      </div>
    </footer>
  );
}

export default function Experience() {
  const root = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [approach, setApproach] = useState(0);
  const [member, setMember] = useState(0);
  const [teamVisible, setTeamVisible] = useState(false);
  const [teamPaused, setTeamPaused] = useState(false);
  const [teamAutoPlayed, setTeamAutoPlayed] = useState(false);
  const [photo, setPhoto] = useState<number | null>(null);
  const [legal, setLegal] = useState<LegalKey | null>(null);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const section = document.getElementById("team");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setTeamVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.35, 0.65] },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!teamVisible || teamPaused || teamAutoPlayed || reduceMotion) return;
    const timer = window.setTimeout(() => {
      if (member === team.length - 1) {
        setTeamAutoPlayed(true);
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        setMember((current) => current + 1);
      }
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [member, teamVisible, teamPaused, teamAutoPlayed, reduceMotion]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".scene-visual").forEach((visual) => {
        const section = visual.closest("section");
        if (!section) return;
        gsap.fromTo(
          visual,
          { scale: 1 },
          {
            scale: 1.065,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>(".stage-card").forEach((card) => {
        gsap.fromTo(
          card,
          { transform: "perspective(1100px) rotateY(-5deg) rotateX(3deg)" },
          {
            transform: "perspective(1100px) rotateY(0deg) rotateX(0deg)",
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 88%", end: "top 48%", scrub: 0.6 },
          },
        );
      });
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  useEffect(() => {
    const modalOpen = photo !== null || legal !== null;
    if (!modalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPhoto(null);
        setLegal(null);
      }
      if (photo !== null && event.key === "ArrowRight") setPhoto((photo + 1) % gallery.length);
      if (photo !== null && event.key === "ArrowLeft") setPhoto((photo - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", keydown);
    };
  }, [photo, legal]);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Theatre-based learning enquiry from ${data.get("name")}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\n\n${data.get("details")}`;
    setFormStatus("Opening your email app — your message is ready to send.");
    window.location.href = `mailto:info@dramanontheatre.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div ref={root}>
      <Header />
      <main>
        <section id="home" className="frame hero-section" aria-labelledby="hero-title">
          <div className="hero-visual"><HeroVideo /></div>
          <div className="hero-shade" />
          <div className="hero-content">
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, transform: "translateY(28px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>Most trainings get sat through.</span>
              <strong>This one gets talked about.</strong>
            </motion.h1>
            <motion.div
              className="hero-bottom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <p>Theatre-based learning for workplaces that want real change.</p>
              <a className="button button-light" href="#contact">Start a conversation <Arrow /></a>
            </motion.div>
          </div>
        </section>

        <section className="frame story-section" aria-labelledby="story-title">
          <div className="story-image scene-visual">
            <Image src="/images/group.jpg" alt="The Dramanon team together" width={826} height={478} sizes="(max-width: 800px) 100vw, 56vw" />
            <div className="story-image-note">
              <h3>Off the shelf or built from scratch.</h3>
              <p>Either way, we deliver it live.</p>
            </div>
          </div>
          <Reveal className="story-copy">
            <h2 id="story-title">Which workplace doesn't have drama?</h2>
            <p>We use theatre to make workplace learning active, memorable and hard to sit through on autopilot.</p>
            <StorySlider />
            <ul className="action-list">
              <li>Reflect</li><li>Participate</li><li>Commit to action</li>
            </ul>
          </Reveal>
        </section>

        <section id="approach" className="frame approach-section" aria-labelledby="approach-title">
          <Reveal className="section-heading approach-heading">
            <h2 id="approach-title">Learn by doing. Learn by feeling.</h2>
            <p>Here's what that looks like — and why it works.</p>
          </Reveal>
          <div className="approach-grid">
            <div className="approach-tabs" role="tablist" aria-label="Our theatre-based approaches">
              {approaches.map((item, index) => (
                <button
                  key={item.title}
                  role="tab"
                  aria-selected={approach === index}
                  aria-controls="approach-panel"
                  className={approach === index ? "active" : ""}
                  onClick={() => setApproach(index)}
                >
                  <span>{item.title}</span><Arrow />
                </button>
              ))}
            </div>
            <div className="approach-stage stage-card" id="approach-panel" role="tabpanel">
              <div className="stage-arch" aria-hidden="true">
                <Image src="/images/logo.jpg" alt="" fill sizes="180px" />
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  className="approach-detail"
                  key={approach}
                  initial={{ opacity: 0, transform: "translateX(18px)" }}
                  animate={{ opacity: 1, transform: "translateX(0px)" }}
                  exit={{ opacity: 0, transform: "translateX(-12px)" }}
                  transition={{ duration: 0.25 }}
                >
                  <h3>{approaches[approach].title}</h3>
                  <p>{approaches[approach].text}</p>
                </motion.div>
              </AnimatePresence>
              <p className="stage-note">Not a template. Built around your people and your brief.</p>
            </div>
          </div>
        </section>

        <section className="frame formats-section" aria-labelledby="formats-title">
          <Reveal className="section-heading formats-heading">
            <h2 id="formats-title">However your people show up.</h2>
            <p>In the room, on screen, or ready to watch anytime.</p>
          </Reveal>
          <div className="format-grid">
            {formats.map((format) => (
              <TiltCard key={format.title} className="format-card">
                <div className="format-image scene-visual">
                  <Image src={format.image} alt={`${format.title} theatre-based learning`} fill sizes="100vw" />
                </div>
                <div className="format-copy"><h3>{format.title}</h3><p>{format.text}</p></div>
              </TiltCard>
            ))}
          </div>
        </section>

        <section
          id="team"
          className="frame team-section"
          aria-labelledby="team-title"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setTeamPaused(true); }}
          onPointerLeave={() => setTeamPaused(false)}
          onFocusCapture={() => setTeamPaused(true)}
          onBlurCapture={() => setTeamPaused(false)}
        >
          <Reveal className="section-heading team-heading">
            <h2 id="team-title">Who you'd actually be working with.</h2>
            <p>Directors, actors, writers, facilitators and collaborators.</p>
          </Reveal>
          <div className="team-feature">
            <AnimatePresence mode="wait">
              <motion.div
                className="team-portrait"
                key={team[member].image}
                initial={{ opacity: 0, transform: "scale(1.025)" }}
                animate={{ opacity: 1, transform: "scale(1)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32 }}
              >
                <Image src={team[member].image} alt={team[member].name} fill sizes="(max-width: 800px) 100vw, 40vw" />
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div
                className="team-bio"
                key={team[member].name}
                initial={{ opacity: 0, transform: "translateY(14px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0, transform: "translateY(-8px)" }}
                transition={{ duration: 0.28 }}
              >
                <h3>{team[member].name}</h3>
                <span>{team[member].role}</span>
                <p>{team[member].bio}</p>
                <a href="#contact" className="text-link">Work with our team <Arrow /></a>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="team-selector" role="tablist" aria-label="Select a team member">
            {team.map((person, index) => (
              <button
                key={person.name}
                className={member === index ? "active" : ""}
                onClick={() => { setMember(index); setTeamAutoPlayed(false); }}
                aria-selected={member === index}
                role="tab"
              >
                <span className="thumb-image"><Image src={person.image} alt="" fill sizes="110px" /></span>
                <span>{person.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="work" className="frame cases-section" aria-labelledby="cases-title">
          <Reveal className="section-heading cases-heading">
            <h2 id="cases-title">Work that moved the room.</h2>
            <p>Trusted by 100+ companies, across 750+ interventions.</p>
          </Reveal>
          <div className="case-grid">
            {cases.map((item) => (
              <TiltCard key={item.title} className="case-card">
                <div className="case-image">
                  <Image src={item.image} alt={item.title} fill sizes="100vw" />
                </div>
                <div className="case-copy"><h3>{item.title}</h3><p>{item.type}</p></div>
              </TiltCard>
            ))}
          </div>
          <div className="client-line" aria-label="Selected clients">
            <span>Adobe</span><span>EY</span><span>Microsoft</span><span>Tata</span><span>Dell</span><span>Cisco</span><span>Volvo</span>
          </div>
      </section>

        <section id="gallery" className="frame gallery-section" aria-labelledby="gallery-title">
          <Reveal className="section-heading gallery-heading">
            <h2 id="gallery-title">Here's how it sometimes looks...</h2>
            <p>Real rooms. Real conversations. Select an image to take a closer look.</p>
          </Reveal>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <button key={item.image} className={`gallery-item gallery-item-${index + 1}`} onClick={() => setPhoto(index)} aria-label={`Open image: ${item.alt}`}>
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 66vw" />
                <span className="gallery-open">View <Arrow /></span>
              </button>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <Reveal className="contact-intro">
            <h2 id="contact-title">Let's get in touch.</h2>
            <p>Tell us what you're dealing with. A bias problem, a policy nobody read, first-time managers — let's make it something people can act on.</p>
            <div className="contact-direct">
              <a href="mailto:info@dramanontheatre.com">info@dramanontheatre.com</a>
              <a href="tel:+919741400177">+91 97414 00177</a>
            </div>
            <SocialLinks />
          </Reveal>
          <Reveal className="contact-form-wrap">
            <form onSubmit={submitForm} className="contact-form">
              <label>Full name<input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
              <label className="phone-field">Phone<input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" /></label>
              <label className="details-field">Details<textarea name="details" required placeholder="What would you like to work on?" rows={2} /></label>
              <button className="button form-button" type="submit">Start a conversation <Arrow /></button>
              {formStatus && <p className="form-status" aria-live="polite">{formStatus}</p>}
            </form>
          </Reveal>
        </section>
      </main>
      <Footer onLegal={setLegal} />

      <AnimatePresence>
        {(photo !== null || legal !== null) && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setPhoto(null); setLegal(null); }}
          >
            <motion.div
              className={photo !== null ? "lightbox" : "legal-modal"}
              role="dialog"
              aria-modal="true"
              aria-label={photo !== null ? gallery[photo].alt : legalContent[legal!].title}
              initial={{ opacity: 0, transform: "scale(0.97)" }}
              animate={{ opacity: 1, transform: "scale(1)" }}
              exit={{ opacity: 0, transform: "scale(0.98)" }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="modal-close" autoFocus onClick={() => { setPhoto(null); setLegal(null); }} aria-label="Close dialog">×</button>
              {photo !== null ? (
                <>
                  <div className="lightbox-image"><Image src={gallery[photo].image} alt={gallery[photo].alt} fill sizes="90vw" /></div>
                  <div className="lightbox-controls">
                    <button onClick={() => setPhoto((photo - 1 + gallery.length) % gallery.length)}>Previous</button>
                    <button onClick={() => setPhoto((photo + 1) % gallery.length)}>Next</button>
                  </div>
                </>
              ) : (
                <><h2>{legalContent[legal!].title}</h2><p>{legalContent[legal!].text}</p><a href="mailto:info@dramanontheatre.com" className="text-link">Contact Dramanon <Arrow /></a></>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
