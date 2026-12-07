import { useEffect, useState } from "react";

const pathContent = {
  clinicians: {
    eyebrow: "For clinicians",
    title: "Learn it today. Use it on your next shift.",
    text: "Short, case-led lessons turn new ideas into confident clinical practice.",
    note: "Built around the decisions you make every day.",
    metric: "12 min",
    metricLabel: "average lesson",
  },
  educators: {
    eyebrow: "For educators",
    title: "Your expertise deserves a bigger classroom.",
    text: "Turn trusted knowledge into clear, engaging learning journeys for every cohort.",
    note: "Keep your voice at the heart of every course.",
    metric: "3×",
    metricLabel: "more ways to teach",
  },
  teams: {
    eyebrow: "For care teams",
    title: "Get everyone moving in the same direction.",
    text: "Build shared skills across roles, locations, and busy clinical schedules.",
    note: "Learning that fits around real work.",
    metric: "1 place",
    metricLabel: "for your whole team",
  },
};

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 34 34" fill="none">
        <path d="M10 5c0 8 14 16 14 24M24 5C24 13 10 21 10 29" />
        <path d="M12 9h10M10 16h14M10 23h10" />
      </svg>
    </span>
  );
}

function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow arrow-diagonal" : "arrow"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4 10h11M10 4l6 6-6 6" />
    </svg>
  );
}

function Header({ dark, onTheme, onContact }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="BioCoder MD home">
        <BrandMark />
        <span>
          BioCoder <b>MD</b>
        </span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        <a onClick={() => setMenuOpen(false)} href="#approach">Our approach</a>
        <a onClick={() => setMenuOpen(false)} href="#programs">Learning paths</a>
        <a onClick={() => setMenuOpen(false)} href="#teams">For teams</a>
        <button className="nav-contact" type="button" onClick={onContact}>
          Let&apos;s talk <Arrow diagonal />
        </button>
        <button
          className="theme-toggle"
          type="button"
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          onClick={onTheme}
        >
          <span aria-hidden="true">{dark ? "☼" : "◐"}</span>
        </button>
      </nav>
    </header>
  );
}

function HeroArt() {
  return (
    <div className="hero-art" aria-label="Illustration of a sample learning dashboard" role="img">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-card">
        <div className="art-card-top">
          <span className="art-kicker">YOUR LEARNING STUDIO</span>
          <span className="live-dot"><i /> IN PROGRESS</span>
        </div>
        <div className="art-title">Clinical AI<br />field guide</div>
        <div className="art-course">
          <div className="course-icon">✳</div>
          <div><b>Understand the systems</b><span>Lesson 02 · 12 min</span></div>
          <span className="play-icon">▶</span>
        </div>
        <div className="art-progress-label"><span>YOUR PATH</span><b>2 of 6 lessons</b></div>
        <div className="progress-track"><span /></div>
        <div className="art-foot">
          <div className="avatar-stack" aria-hidden="true">
            <span>J</span><span>A</span><span>M</span><i>+8</i>
          </div>
          <span>Learning together</span>
        </div>
      </div>
      <div className="floating-note note-top"><span className="note-star">✳</span><div><b>Small steps.</b><span>Lasting skills.</span></div></div>
      <div className="floating-note note-bottom"><span className="note-check">✓</span><div><b>Progress saved</b><span>Keep your momentum</span></div></div>
      <span className="art-spark spark-one">✳</span>
      <span className="art-spark spark-two">✦</span>
    </div>
  );
}

function ProgramCard({ program, onOpen, index }) {
  return (
    <article className={`program-card card-${program.color}`} style={{ "--card-index": index }}>
      <div className="program-card-top">
        <span className="program-mark">{program.mark}</span>
        <span className="course-category">{program.category}</span>
      </div>
      <h3>{program.title}</h3>
      <p>{program.description}</p>
      <div className="program-meta">
        <span>{program.duration}</span>
        <span>{program.learners} learners</span>
      </div>
      <button type="button" className="text-link" onClick={() => onOpen(program)}>
        Explore this path <Arrow />
      </button>
    </article>
  );
}

function ProgramDialog({ program, onClose }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!program) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="dialog program-dialog" role="dialog" aria-modal="true" aria-labelledby="program-dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        <span className="dialog-eyebrow">{program.category} · {program.level}</span>
        <h2 id="program-dialog-title">{program.title}</h2>
        <p>{program.description}</p>
        <div className="lesson-list">
          {program.modules.map((module, index) => (
            <div className="lesson-row" key={module}>
              <span className="lesson-number">0{index + 1}</span>
              <span>{module}</span>
              <span className="lesson-duration">{index === 0 ? "12 min" : `${14 + index * 3} min`}</span>
            </div>
          ))}
        </div>
        <p className="dialog-footnote">Sample curriculum preview · no account required</p>
      </section>
    </div>
  );
}

function ContactDialog({ programs, onClose }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setStatus("sending");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your request could not be sent.");
      setStatus("sent");
    } catch (submitError) {
      setError(submitError.message || "Unable to reach the demo server. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="dialog contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        {status === "sent" ? (
          <div className="success-state">
            <span className="success-icon">✓</span>
            <span className="dialog-eyebrow">MESSAGE RECEIVED</span>
            <h2 id="contact-title">Thanks for reaching out.</h2>
            <p>Your demo enquiry was added to this local demo session.</p>
            <button type="button" className="button button-dark" onClick={onClose}>Back to BioCoder MD</button>
          </div>
        ) : (
          <>
            <span className="dialog-eyebrow">START A CONVERSATION</span>
            <h2 id="contact-title">Let&apos;s make learning work for your team.</h2>
            <p>Tell us a little about your goals. This demo stores enquiries in memory only.</p>
            <form className="contact-form" onSubmit={submit}>
              <label>
                Your name
                <input name="name" autoComplete="name" required maxLength="120" placeholder="Jordan Lee" />
              </label>
              <label>
                Work email
                <input name="email" autoComplete="email" type="email" required maxLength="254" placeholder="jordan@clinic.org" />
              </label>
              <label>
                Organization
                <input name="organization" autoComplete="organization" required maxLength="160" placeholder="Your organization" />
              </label>
              <label>
                I&apos;m interested in
                <select name="program" required defaultValue="">
                  <option value="" disabled>Choose a learning path</option>
                  {programs.map((program) => <option value={program.title} key={program.id}>{program.title}</option>)}
                  <option value="A custom team academy">A custom team academy</option>
                </select>
              </label>
              <label className="form-wide">
                What would you like to achieve? <span className="optional">(optional)</span>
                <textarea name="message" rows="3" maxLength="2000" placeholder="Share a goal or question..." />
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="button button-dark form-wide" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send demo enquiry"} <Arrow />
              </button>
              <p className="form-note form-wide">Demo only — no email is sent and no database is connected.</p>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function App() {
  const [programs, setPrograms] = useState([]);
  const [programError, setProgramError] = useState("");
  const [activePath, setActivePath] = useState("clinicians");
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("biocoder-theme") === "dark");

  useEffect(() => {
    let active = true;
    fetch("/api/programs")
      .then(async (response) => {
        if (!response.ok) throw new Error("Learning paths could not be loaded.");
        return response.json();
      })
      .then((result) => {
        if (active) setPrograms(result.programs);
      })
      .catch((error) => {
        if (active) setProgramError(error.message || "Unable to load sample learning paths.");
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    localStorage.setItem("biocoder-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className={dark ? "app theme-dark" : "app"}>
      <Header dark={dark} onTheme={() => setDark((value) => !value)} onContact={() => setContactOpen(true)} />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-rule" /> THE BIOCODER MD LEARNING STUDIO</span>
            <h1>Clinical learning<br />for <em>what&apos;s next.</em></h1>
            <p className="hero-description">
              Thoughtful, practical education for the people moving medicine forward. Built to turn expertise into everyday confidence.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#programs">Explore learning paths <Arrow /></a>
              <a className="quiet-link" href="#approach">Our approach <span>↓</span></a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true"><span>R</span><span>S</span><span>K</span><i>+</i></div>
              <p><b>Made for people in medicine</b><br />From first questions to new specialties</p>
            </div>
          </div>
          <HeroArt />
          <div className="hero-bottom-note"><span>01 / 03</span><span>Learn with intention</span><span className="note-line" /></div>
        </section>

        <section className="trust-strip" aria-label="Our learning principles">
          <div className="section-wrap trust-inner">
            <span>Made for the realities of care</span>
            <div><i>✳</i> Evidence-minded</div>
            <div><i>✳</i> Human by design</div>
            <div><i>✳</i> Ready for practice</div>
          </div>
        </section>

        <section className="approach section-wrap" id="approach">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-rule" /> A BETTER WAY TO LEARN</span>
              <h2>Knowledge is a start.<br /><em>Capability is the goal.</em></h2>
            </div>
            <p>Healthcare keeps changing. Learning should help you meet that change with curiosity, good judgment, and skills you can put to work.</p>
          </div>
          <div className="approach-grid">
            <article className="approach-card">
              <span className="approach-index">01</span><span className="approach-icon icon-lime">↗</span>
              <h3>Start with the real question</h3>
              <p>Begin with a challenge from practice, not a pile of slides.</p>
            </article>
            <article className="approach-card">
              <span className="approach-index">02</span><span className="approach-icon icon-lilac">◎</span>
              <h3>Learn in useful moments</h3>
              <p>Short lessons make room for learning between everything else.</p>
            </article>
            <article className="approach-card">
              <span className="approach-index">03</span><span className="approach-icon icon-coral">✳</span>
              <h3>Bring it back to care</h3>
              <p>Try, reflect, and connect new ideas to the work you already do.</p>
            </article>
          </div>
        </section>

        <section className="path-section" id="teams">
          <div className="section-wrap path-layout">
            <div className="path-copy">
              <span className="eyebrow"><span className="eyebrow-rule" /> LEARNING THAT FITS YOUR WORLD</span>
              <h2>One platform.<br /><em>Many ways forward.</em></h2>
              <p>Whether you&apos;re building confidence, teaching the next generation, or growing a team, choose a path that meets you where you are.</p>
              <div className="path-tabs" role="tablist" aria-label="Choose who you are learning for">
                {Object.entries({ clinicians: "Clinicians", educators: "Educators", teams: "Care teams" }).map(([key, label]) => (
                  <button
                    className={activePath === key ? "path-tab active" : "path-tab"}
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activePath === key}
                    aria-controls="path-panel"
                    onClick={() => setActivePath(key)}
                  >{label}</button>
                ))}
              </div>
              <div className="path-copy-panel" role="tabpanel" id="path-panel">
                <span className="path-eyebrow">{pathContent[activePath].eyebrow}</span>
                <h3>{pathContent[activePath].title}</h3>
                <p>{pathContent[activePath].text}</p>
                <a className="text-link" href="#programs">Find your learning path <Arrow /></a>
              </div>
            </div>
            <div className="path-visual">
              <div className="path-sticker sticker-top">LEARN<br />BY DOING <span>↘</span></div>
              <div className="path-visual-orbit" />
              <div className="path-dashboard">
                <div className="dashboard-top"><span>YOUR NEXT STEP</span><span className="dashboard-dots">•••</span></div>
                <div className="dashboard-symbol">✳</div>
                <div className="dashboard-caption">A little learning,<br /><b>a lot of possibility.</b></div>
                <div className="dashboard-divider" />
                <div className="dashboard-bottom">
                  <span><i className="green-dot" /> {pathContent[activePath].note}</span>
                  <span className="dashboard-metric">{pathContent[activePath].metric}<small>{pathContent[activePath].metricLabel}</small></span>
                </div>
              </div>
              <div className="path-sticker sticker-bottom"><span>✦</span> MADE FOR<br />REAL LIFE</div>
            </div>
          </div>
        </section>

        <section className="programs section-wrap" id="programs">
          <div className="program-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-rule" /> SAMPLE LEARNING PATHS</span>
              <h2>Start somewhere<br /><em>that matters.</em></h2>
            </div>
            <p>Explore a few ways to build skills for modern medicine. Every path is designed to be clear, practical, and easy to pick up.</p>
          </div>
          {programError && <p className="inline-error" role="alert">{programError}</p>}
          <div className="program-grid">
            {programs.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} onOpen={setSelectedProgram} />
            ))}
          </div>
          <div className="program-disclaimer"><span>✳</span> These are illustrative demo programs, not accredited medical advice or training.</div>
        </section>

        <section className="closing section-wrap">
          <div className="closing-mark"><BrandMark /></div>
          <div>
            <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Let&apos;s make learning<br /><em>feel like progress.</em></h2>
          </div>
          <div className="closing-cta">
            <p>For clinicians, educators, and teams who believe better learning can make a difference.</p>
            <button className="button button-light" type="button" onClick={() => setContactOpen(true)}>Talk about your goals <Arrow /></button>
          </div>
          <span className="closing-spark">✳</span>
        </section>
      </main>
      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><BrandMark /><span>BioCoder <b>MD</b></span></a>
        <p>Better learning for better care.</p>
        <span>© {new Date().getFullYear()} BioCoder MD <i>·</i> Demo experience</span>
      </footer>
      {selectedProgram && <ProgramDialog program={selectedProgram} onClose={() => setSelectedProgram(null)} />}
      {contactOpen && <ContactDialog programs={programs} onClose={() => setContactOpen(false)} />}
    </div>
  );
}

export default App;
