"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ScanLine,
  GraduationCap,
  CodeXml,
  Users,
  Wheat,
  Play,
  Layers,
} from "lucide-react";
import { featured } from "./registry";
import { Poster } from "./posters";
import { Lab } from "./labs";

export function Showcase({ id }: { id: number }) {
  const [mode, toggle] = useState("preview"),
    [step, select] = useState(0);
  const flow = featured[id].flow;
  return (
    <div className="showcase">
      <div className="switcher">
        <button
          aria-pressed={mode === "preview"}
          onClick={() => toggle("preview")}
        >
          Preview
        </button>
        <button aria-pressed={mode === "demo"} onClick={() => toggle("demo")}>
          <Play />
          Try demo
        </button>
        <button aria-pressed={mode === "steps"} onClick={() => toggle("steps")}>
          <Layers />
          How it works
        </button>
      </div>
      {mode === "preview" && <Poster id={id} open={() => toggle("demo")} />}
      <div hidden={mode !== "demo"}>
        <Lab id={id} />
      </div>
      {mode === "steps" && (
        <div className={"stage tour lab" + id}>
          <div className="walk">
            <div className="steps">
              {flow.map(([label], i) => (
                <button
                  key={label}
                  aria-label={label}
                  aria-pressed={step === i}
                  onClick={() => select(i)}
                  className={i <= step ? "visited" : ""}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <div className="explanation" key={step}>
                <small>
                  Step {step + 1} / {flow.length}
                </small>
                <h4>{flow[step][0]}</h4>
                <p>{flow[step][1]}</p>
              </div>
            </div>
            <div className="row">
              <button disabled={!step} onClick={() => select(step - 1)}>
                <ArrowLeft /> Back
              </button>
              <button onClick={() => select((step + 1) % flow.length)}>
                {step === flow.length - 1 ? "Restart" : "Next step"}{" "}
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function Balloon() {
  return (
    <svg className="aerostat" viewBox="0 0 120 164" aria-hidden="true">
      <path
        stroke="#203748"
        strokeWidth="2"
        fill="none"
        d="M40 109L53 143H67L80 109M52 111L57 145M68 111L63 145"
      />
      <path
        fill="#bf381b"
        d="M46 120C29 99 4 84 4 52C4 -14 116 -14 116 52C116 84 91 99 74 120Z"
      />
      <path
        fill="#fffbde"
        d="M46 120C38 97 17 81 17 52C17 -14 103 -14 103 52C103 81 82 97 74 120Z"
      />
      <path
        fill="#fa5529"
        d="M51 120C44 94 31 81 31 52C31 -14 89 -14 89 52C89 81 76 94 69 120Z"
      />
      <path
        fill="#ffbf55"
        d="M56 120Q50 80 50 52C50 -14 70 -14 70 52Q70 80 64 120Z"
      />
      <path
        fill="#632222"
        opacity=".16"
        d="M4 52Q55 95 116 52C116 84 91 99 74 120H46C29 99 4 84 4 52"
      />
      <path fill="#163d49" d="M44 117H76L72 126H48ZM48 141H72L69 157H51Z" />
      <path stroke="#efa34a" strokeWidth="4" d="M51 146H69" />
    </svg>
  );
}
export function Journey({ items }: { items: string[][] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, set] = useState(0);
  useEffect(() => {
    const el = root.current!,
      cards = Array.from(el.querySelectorAll<HTMLElement>(".stopCard"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const start = cards[0].getBoundingClientRect().top;
      const distance = cards.at(-1)!.offsetTop - cards[0].offsetTop;
      const progress = Math.max(
        0,
        Math.min(1, (innerHeight * 0.45 - start) / Math.max(1, distance)),
      );
      el.style.setProperty("--progress", String(progress));
      let index = 0;
      cards.forEach((card, i) => {
        if (card.getBoundingClientRect().top < innerHeight * 0.42) index = i;
      });
      set(index);
    };
    const watch = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", watch, { passive: true });
    addEventListener("resize", watch);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", watch);
      removeEventListener("resize", watch);
    };
  }, []);
  return (
    <div className="journey" ref={root}>
      <div className="postcard">
        <div className="scenery" aria-hidden="true">
          <div className="orb" />
          <div className="ridge" />
          <div className="flight">
            <Balloon />
          </div>
          <div className="year" key={active}>
            <small>Stop 0{active + 1} / 05</small>
            {["2026", "2026", "2025", "2024", "2023"][active]}
          </div>
        </div>
        <nav aria-label="Timeline milestones">
          {items.map(([date, org], i) => (
            <a
              key={date}
              href={"#stop-" + i}
              aria-label={date + " " + org}
              aria-current={i === active ? "step" : undefined}
            >
              0{i + 1}
            </a>
          ))}
        </nav>
      </div>
      <div className="stops">
        {items.map(([date, org, title, description], i) => {
          const Icon = [Wheat, ScanLine, CodeXml, Users, GraduationCap][i];
          return (
            <article
              id={"stop-" + i}
              key={date}
              className={"stopCard" + (active === i ? " current" : "")}
            >
              <div className="stopIcon">
                <Icon />
              </div>
              <small>{date}</small>
              <h3>{org}</h3>
              <strong>{title}</strong>
              <p>{description}</p>
              {i < 2 && (
                <a
                  className="under"
                  href={"/projects/" + featured[2 + i].slug + "/"}
                >
                  View research <ArrowUpRight />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
export function Findings({ ct }: { ct: boolean }) {
  return ct ? (
    <div className="finding">
      <small>4 feature extractors × 9 classifiers</small>
      <div className="dots" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <i style={{ animationDelay: i * 28 + "ms" }} key={i} />
        ))}
      </div>
    </div>
  ) : (
    <div className="finding">
      <small>Errors in 11,250 test images</small>
      {["VGG16", "Swin-T"].map((name, i) => (
        <div className="resultBar" key={name}>
          {name}
          <div>
            <i style={{ width: i ? "82.53%" : "100%" }} />
          </div>
          {i ? 137 : 166}
        </div>
      ))}
    </div>
  );
}
