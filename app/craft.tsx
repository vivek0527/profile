"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { featured } from "./registry";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Layers() {
  return (
    <svg
      viewBox="0 0 576 396"
      role="img"
      aria-label="A page separates into layout, components, data and interaction"
    >
      <path
        className="guides"
        strokeDasharray="4 4"
        d="M4 73v227 M170 19v227 M419 100v227 M253 154v227"
      />
      {["Layout", "Components", "Data", "Interaction"].map((label, i) => (
        <g key={label} className={"plane plane" + i}>
          <path d="M4 73l249 81 166-54v4l-166 54-249-81zM253 154v4" />
          <g transform="matrix(.83 .27 -.83 .27 170 19)">
            <rect
              width="300"
              height="200"
              fill={i === 0 || i === 1 ? "var(--paperArt)" : "none"}
            />
            {!i && (
              <g opacity=".42">
                {range(12).map((j) => (
                  <rect
                    key={j}
                    x={8 + j * 24}
                    y="8"
                    width="21"
                    height="184"
                    strokeWidth=".65"
                  />
                ))}
                <path
                  strokeDasharray="4 4"
                  d="M8 32H294M8 128H294M100 32V190M200 32V190"
                />
              </g>
            )}
            {i === 1 && (
              <>
                {[
                  [12, 10, 276, 18],
                  [12, 36, 180, 90],
                  [204, 36, 84, 90],
                  ...[12, 104, 196].map((x) => [x, 136, 84, 54]),
                ].map(([x, y, w, h]) => (
                  <g
                    key={x + "-" + y}
                    transform={"translate(" + x + " " + y + ")"}
                  >
                    <path
                      d={`M0 0h${w}v${h}h-${w}zM0 ${h}l-12 12h${w}l12-12M${w - 12} ${h + 12}v-${h}l12-12`}
                      fill="var(--paperArt)"
                    />
                    <rect
                      transform="translate(-12 12)"
                      width={w}
                      height={h}
                      fill="var(--paperArt)"
                    />
                  </g>
                ))}
                {range(5).map((j) => (
                  <rect
                    key={j}
                    x="202"
                    y={54 + j * 16}
                    width="64"
                    height="10"
                    opacity=".6"
                  />
                ))}
              </>
            )}
            {i === 2 && (
              <>
                <g opacity=".6">
                  <path d="M14 18h34M200 18h20m9 0h20m9 0h20M12 36h180v90H12z" />
                  {range(6).map((j) => (
                    <path
                      key={j}
                      d={`M12 ${45 + j * 14}q40 18 90 0t90 0M212 ${44 + j * 14}h${j % 2 ? 48 : 66}`}
                    />
                  ))}
                  {[12, 108, 204].map((x) => (
                    <path
                      key={x}
                      transform={"translate(" + x + " 136)"}
                      d="M0 0h74v26H0zM0 26l18-17 13 10 18-15 25 22M0 34h60M0 41h36"
                    />
                  ))}
                </g>
                <path
                  className="signal drawLine"
                  pathLength="1"
                  strokeWidth="3"
                  d="M24 82Q65 121 104 77T180 74"
                />
                {[
                  [24, 82],
                  [104, 77],
                  [180, 74],
                ].map(([x, y]) => (
                  <circle key={x} className="solid" cx={x} cy={y} r="5" />
                ))}
              </>
            )}
            {i === 3 && (
              <g className="signal" strokeWidth="2">
                <rect x="104" y="130" width="90" height="60" />
                <rect
                  x="210"
                  y="38"
                  width="80"
                  height="90"
                  strokeDasharray="4 5"
                  opacity=".5"
                />
                <path
                  fill="currentColor"
                  fillOpacity=".2"
                  d="M216 108h68v14h-68zM216 122l10 10h68l-10-10M284 108l10 10v14"
                />
              </g>
            )}
          </g>
          {i === 3 && (
            <path className="solid pointerArt" d="M320 110l7 19 4-8 10-2z" />
          )}
          <g className="layerLabel">
            <path d="M424 100h18" />
            <text x="448" y="104">
              {label}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}
function Gate() {
  return (
    <svg
      viewBox="4 24 552 372"
      role="img"
      aria-label="A request passes through one of thirteen roles and returns with one database record"
    >
      <g className="drawBoxes">
        {[
          [16, 68, 144, 248],
          [234, 38, 62, 304],
          [384, 66, 152, 248],
        ].map(([x, y, w, h]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width={w}
            height={h}
            rx="11"
            pathLength="1"
          />
        ))}
      </g>
      <path
        opacity=".65"
        d="M16 92h144M27 80h5m5 0h5m5 0h5M32 116h60M32 235h68M395 90h65M426 112v202"
      />
      <rect x="32" y="128" width="112" height="24" rx="6" />
      <rect
        className="signal"
        x="94"
        y="247"
        width="52"
        height="26"
        rx="13"
        fill="currentColor"
        fillOpacity=".18"
      />
      {range(13).map((i) => (
        <rect
          key={i}
          className={i === 4 ? "signal unlock" : ""}
          x="246"
          y={48 + i * 22.8}
          width="38"
          height="15"
          rx="8"
          opacity={i === 4 ? 1 : 0.55}
        />
      ))}
      {range(6).map((i) => (
        <path
          key={i}
          opacity=".65"
          d={`M384 ${112 + 34 * i}h152m-140 17h18m22 0h${[72, 50, 82, 58, 76, 40][i]}`}
        />
      ))}
      <rect className="solid readRow" x="384" y="180" width="152" height="34" />
      <path
        strokeDasharray="3 4"
        opacity=".55"
        d="M146 260C202 260 194 147 246 147H284C345 147 332 197 384 197"
      />
      <circle className="solid requestDot" r="5" />
      <g textAnchor="middle">
        <text x="88" y="344">
          The page
        </text>
        <text x="265" y="385">
          13 roles, one opens
        </text>
        <text x="460" y="344">
          The database
        </text>
      </g>
    </svg>
  );
}
function Grain() {
  return (
    <svg
      viewBox="4 50 552 300"
      role="img"
      aria-label="A scanning window reads a rice grain and Basmati gets the highest score"
    >
      <defs>
        <pattern
          id="ricePixels"
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M2 2h2m4 5h2m-8 3h1m8-8h1"
            strokeWidth="2"
            className="signal"
          />
        </pattern>
      </defs>
      <g opacity=".28">
        {range(14).map((i) => (
          <path key={i} d={`M${14 + i * 25.7} 72v231`} />
        ))}
        {range(10).map((i) => (
          <path key={i} d={`M14 ${72 + i * 25.67}h334`} />
        ))}
      </g>
      <path
        className="drawLine"
        pathLength="1"
        d="M47 192C39 147 151 125 212 141S330 183 307 204C253 266 55 236 47 192Z"
      />
      <g className="scanBox">
        <rect width="77" height="77" fill="url(#ricePixels)" opacity=".4" />
        <path
          className="signal"
          strokeWidth="2"
          fill="currentColor"
          fillOpacity=".2"
          d="M0 17V0h17M60 0h17v17M77 60v17H60M17 77H0V60"
        />
        <rect className="solid" opacity=".13" width="77" height="77" />
      </g>
      <g opacity=".55">
        <path className="ray topRay" d="M0 0H1" />
        <path className="ray bottomRay" d="M0 0H1" />
      </g>
      <circle cx="391" cy="188" r="15" />
      <circle className="solid" cx="391" cy="188" r="4" />
      {["Arborio", "Basmati", "Ipsala", "Jasmine", "Karacadag"].map(
        (name, i) => (
          <g key={name}>
            <path opacity=".55" d={`M406 188L432 ${87 + i * 51}`} />
            <g transform={`translate(435 ${87 + i * 51})`}>
              <text y="-12">{name}</text>
              <rect y="-6" width="104" height="12" rx="6" />
              <rect
                className="scoreBar"
                x="2"
                y="-4"
                width={[14, 96, 21, 28, 10][i]}
                height="8"
                rx="4"
                fill={
                  ["#ac7924", "#7853ae", "#4778ae", "#ae5582", "#bc573a"][i]
                }
                stroke="none"
              />
            </g>
          </g>
        ),
      )}
      <text x="181" y="336" textAnchor="middle">
        It reads a few pixels at a time
      </text>
    </svg>
  );
}
const craft = [
  {
    name: "Frontend development",
    Art: Layers,
    project: 1,
    intro:
      "I build responsive pages with Next.js, React and TypeScript. In the trip planner, changing a stop updates the route and itinerary together.",
  },
  {
    name: "Backend development",
    Art: Gate,
    project: 0,
    intro:
      "I design PostgreSQL databases and the APIs that use them. In Digital Campus, the server checks a teacher’s role and college before returning attendance records.",
  },
  {
    name: "Machine learning",
    Art: Grain,
    project: 2,
    intro:
      "I train computer vision models to distinguish five rice varieties. I compare predictions on unseen images and study which grains the models confuse.",
  },
];
function CraftCard({ id }: { id: number }) {
  const { name, Art, project, intro } = craft[id];
  const ref = useRef<HTMLButtonElement>(null);
  const [run, replay] = useState(0);
  const [visible, show] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => show(entry.intersectionRatio >= 0.22),
      { threshold: [0, 0.22] },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <article className={"craftCard chapter-" + id}>
      <button
        ref={ref}
        className={"playArt" + (visible ? " running" : "")}
        onClick={() => replay((n) => n + 1)}
        aria-label={"Play again · " + name}
      >
        <Art key={run} />
        <span>
          <RotateCcw />
          Play again
        </span>
      </button>
      <div>
        <h4>{name}</h4>
        <p>{intro}</p>
        <a
          className="under"
          href={"/projects/" + featured[project].slug + "/#experiment"}
        >
          {featured[project].name}
          <ArrowRight />
        </a>
      </div>
    </article>
  );
}
export function Craft() {
  return (
    <section className="section craft">
      <small>How I build</small>
      <h2>
        What I <em>do</em>
        <span>.</span>
      </h2>
      <div>
        {craft.map((item, id) => (
          <CraftCard id={id} key={item.name} />
        ))}
      </div>
    </section>
  );
}
