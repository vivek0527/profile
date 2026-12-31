"use client";
import Sky from "./sky";
import { Opening, EmailCopy } from "./opening";
import { Component, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Pause,
  Play,
  Command,
} from "lucide-react";
import { create } from "zustand";
import { motion, MotionConfig } from "framer-motion";
import { registry, linkedin, github, mail } from "./registry";
const settings = create<{ quiet: boolean; set: (v: boolean) => void }>(
  (set) => ({ quiet: false, set: (quiet) => set({ quiet }) }),
);
const links = [
  ["Home", "top"],
  ["Selected work", "work"],
  ["Experience", "experience"],
  ["Research", "research"],
  ["GitHub projects", "github"],
  ["About", "about"],
  ["Contact", "contact"],
];
const lookup = [
  ...links.map(([title, id]) => ({ title, url: "/#" + id, text: "Section" })),
  ...registry.flatMap((p) => [
    { title: p.name, url: "/projects/" + p.slug + "/", text: p.tools },
    ...p.flow.map(([s, t]) => ({
      title: p.name + " / " + s,
      url: "/projects/" + p.slug + "/#architecture",
      text: t,
    })),
  ]),
];
export function Social() {
  return (
    <div className="social">
      {[
        [github, "GitHub"],
        [linkedin, "LinkedIn"],
        ["mailto:" + mail, "Email"],
      ].map(([href, s]) => (
        <a href={href} key={s}>
          {s}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
export function Frame({ children }: { children: ReactNode }) {
  const [open, expand] = useState(false),
    [light, theme] = useState(false),
    [term, search] = useState(""),
    [scrolled, setScrolled] = useState(false),
    [active, mark] = useState("top");
  const modal = useRef<HTMLDialogElement>(null);
  const { quiet, set } = settings();
  function show() {
    search("");
    expand(false);
    modal.current?.showModal();
    modal.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    try {
      theme(localStorage.vista === "sunset");
      set(localStorage.quick === "1");
    } catch {
      return;
    }
  }, [set]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.current?.open) modal.current.close();
        else show();
      }
      if (e.key === "Escape") expand(false);
    };
    const watch = () => {
      setScrolled(scrollY > 24);
      let id = "top";
      for (const [, name] of links) {
        const el = document.getElementById(name);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.42)
          id = name;
      }
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3)
        id = "contact";
      mark(id);
    };
    addEventListener("keydown", key);
    addEventListener("scroll", watch, { passive: true });
    watch();
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("scroll", watch);
    };
  }, []);
  useEffect(() => {
    if (quiet || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false,
      clean = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")])
      .then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".chapter").forEach((el) =>
            gsap.fromTo(
              el.querySelector(".poster") || el.querySelector(".showcase"),
              { yPercent: 2, rotate: 0 },
              {
                yPercent: -1,
                rotate: 0,
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.4,
                },
              },
            ),
          );
        });
        const scroll = matchMedia("(pointer:fine)").matches
          ? new Lenis({
              autoRaf: true,
              lerp: 0.16,
              prevent: (node) => !!node.closest("dialog,select,textarea"),
            })
          : null;
        clean = () => {
          scroll?.destroy();
          ctx.revert();
        };
      })
      .catch(() => {});
    return () => {
      disposed = true;
      clean();
    };
  }, [quiet]);
  const results = lookup.filter((o) =>
    (o.title + " " + o.text).toLowerCase().includes(term.trim().toLowerCase()),
  );
  return (
    <MotionConfig reducedMotion={quiet ? "always" : "user"}>
      <div
        className={"site " + (light ? "light " : "") + (quiet ? "quiet" : "")}
        id="top"
      >
        <a href="#work" className="skip">
          Skip introduction
        </a>
        <header className={!scrolled && active === "top" ? "atTop" : ""}>
          <div className="wrap bar">
            <a
              className="logo"
              href="/#top"
              aria-label="Vivek Kumar Yadav home"
            >
              <svg viewBox="0 0 52 32" width="48" aria-hidden="true">
                <path
                  d="M0 3h9l9 17 9-17h9L21 30h-7zM40 3h10L35 30H25z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <nav className={open ? "open" : ""} onClick={() => expand(false)}>
              {links.map(([s, id]) => (
                <a
                  key={id}
                  href={"/#" + id}
                  aria-current={active === id ? "location" : undefined}
                >
                  {s}
                </a>
              ))}
              <a className="mobile" href="/Vivek_Kumar_Yadav.pdf" download>
                Download résumé
              </a>
            </nav>
            <div className="utilities">
              <button
                aria-label="Search portfolio"
                title="Search · Ctrl or Cmd + K"
                onClick={show}
              >
                <Search />
              </button>
              <button
                aria-label="Sunset theme"
                title="Switch between morning and sunset"
                aria-pressed={light}
                onClick={() => {
                  theme(!light);
                  try {
                    localStorage.vista = light ? "morning" : "sunset";
                  } catch {
                    /* Storage disabled */
                  }
                }}
              >
                {light ? <Sun /> : <Moon />}
              </button>
              <a className="resume" href="/Vivek_Kumar_Yadav.pdf" download>
                Résumé <Download />
              </a>
              <button
                className="mobile"
                aria-label="Navigation"
                aria-expanded={open}
                onClick={() => expand(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <dialog
          ref={modal}
          aria-label="Portfolio search"
          onClick={(e) => {
            if (e.target === e.currentTarget) modal.current?.close();
          }}
        >
          <div>
            <div className="row">
              <Search />
              <input
                autoFocus
                placeholder="Search projects, skills and workflows"
                value={term}
                aria-label="Search"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results.length) {
                    modal.current?.close();
                    location.href = results[0].url;
                  }
                }}
                onChange={(e) => search(e.target.value)}
              />
              <button
                aria-label="Close search"
                onClick={() => modal.current?.close()}
              >
                <X />
              </button>
            </div>
            {results.map((r) => (
              <a
                href={r.url}
                key={r.title}
                onClick={() => modal.current?.close()}
              >
                {r.title}
                <span>{r.text}</span>
              </a>
            ))}
            {!results.length && (
              <p>No matches. Try attendance, Prisma or PyTorch.</p>
            )}
          </div>
        </dialog>
        <main id="main">{children}</main>
        <footer id="contact">
          <div className="wrap">
            <small>Contact / Janakpur, Nepal</small>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <div className="mailGroup">
              <a href={"mailto:" + mail} className="mail">
                {mail}
                <ArrowUpRight />
              </a>
              <EmailCopy />
            </div>
            <div className="bottom">
              <Social />
              <Opening />
              <a href="/Vivek_Kumar_Yadav.pdf" download>
                Download résumé <Download />
              </a>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
class Guard extends Component<
  { children: ReactNode; failed: () => void },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  componentDidCatch() {
    this.props.failed();
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}
const shapes = ["Trefoil", "Quatrefoil", "Cinquefoil"];
export function Art() {
  const [mode, change] = useState(0),
    [moving, toggle] = useState(true),
    [live, setLive] = useState(false),
    [seen, view] = useState(true),
    [Scene, load] = useState<typeof import("./sculpture").default | null>(null);
  const box = useRef<HTMLDivElement>(null),
    quiet = settings((s) => s.quiet);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => view(e.isIntersecting));
    observer.observe(box.current!);
    const allowed = matchMedia(
      "(min-width:801px) and (prefers-reduced-motion:no-preference)",
    );
    const attempt = () => {
      if (!allowed.matches || quiet || !window.WebGL2RenderingContext) {
        load(null);
        return;
      }
      import("./sculpture")
        .then((m) => load(() => m.default))
        .catch(() => load(null));
    };
    attempt();
    allowed.addEventListener("change", attempt);
    return () => {
      allowed.removeEventListener("change", attempt);
      observer.disconnect();
    };
  }, [quiet]);
  const run = Scene && seen && moving && !quiet;
  return (
    <div className="object" ref={box}>
      <div className="visual" aria-hidden="true">
        <motion.img
          draggable={false}
          key={mode}
          src={"/form" + mode + ".webp"}
          alt=""
          width="1024"
          height="1024"
          animate={{ opacity: run && live ? 0 : 1, rotate: mode * 0.001 }}
        />
        {Scene && run && (
          <Guard
            failed={() => {
              load(null);
              setLive(false);
            }}
          >
            <Scene mode={mode} ready={() => setLive(true)} />
          </Guard>
        )}
      </div>
      <div className="shapecontrol">
        <button
          aria-label="Previous form"
          onClick={() => change((mode + 2) % 3)}
        >
          <ArrowLeft />
        </button>
        <small aria-live="polite">
          0{mode + 1} / {shapes[mode]}
        </small>
        <button aria-label="Next form" onClick={() => change((mode + 1) % 3)}>
          <ArrowRight />
        </button>
        {Scene && !quiet && (
          <button
            aria-label={moving ? "Pause sculpture" : "Play sculpture"}
            onClick={() => toggle(!moving)}
          >
            {moving ? <Pause /> : <Play />}
          </button>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  const { quiet, set } = settings();
  const [paused, stop] = useState(false);
  return (
    <section className="hero vista">
      <Sky paused={paused || quiet} />
      <div className="wrap heroInner">
        <div className="copy">
          <small className="status">
            <i />
            Open to opportunities
          </small>
          <h1 aria-label="Vivek Kumar Yadav">
            <span>Vivek Kumar</span>
            <span>
              <em>Yadav</em>
              <b>.</b>
            </span>
          </h1>
          <h3>
            Software Engineer <em>/</em> AI &amp; Full-Stack Developer
          </h3>
          <p>
            From Janakpur, Nepal. I build software for campuses and travellers,
            and research computer vision at NIT Rourkela.
          </p>
          <div className="actions">
            <a href="#work" className="primary">
              Explore work <ArrowDown />
            </a>
            <a href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="base">
          <Social />
          <button
            onClick={() => {
              set(!quiet);
              try {
                localStorage.quick = quiet ? "0" : "1";
              } catch {
                /* storage unavailable */
              }
            }}
            aria-pressed={quiet}
          >
            <i />
            Recruiter mode
          </button>
          <button
            className="weather"
            disabled={quiet}
            aria-label={paused ? "Play landscape" : "Pause landscape"}
            onClick={() => stop(!paused)}
          >
            {paused || quiet ? <Play /> : <Pause />}
            <span>{paused || quiet ? "Play" : "Pause"} motion</span>
          </button>
        </div>
      </div>
    </section>
  );
}
