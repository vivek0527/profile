"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  GraduationCap,
  MapPin,
  ScanLine,
  Wheat,
} from "lucide-react";
import { roles, rice, registry, Project } from "./registry";
import { nearby } from "./math";
function Campus() {
  const [role, choose] = useState(2),
    [marked, set] = useState(false);
  return (
    <>
      <div className="row">
        <GraduationCap />
        <select
          aria-label="Portal role"
          value={role}
          onChange={(e) => choose(+e.target.value)}
        >
          {roles.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <motion.div key={role} initial={{ y: 6 }} animate={{ y: 0 }}>
        <small>Campus A　/　{roles[role][0]}</small>
        <h4>{roles[role][1]}</h4>
        <p>
          {role === 0 && marked ? "19 of 21 classes attended" : roles[role][2]}
        </p>
        <div className="bars">
          {[
            0.45, 0.6, 0.52, 0.72, 0.5, 0.86, 0.65, 0.9, 0.77, 0.95, 0.7, 0.88,
          ].map((n, i) => (
            <motion.i
              key={i}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: role === 2 && marked ? 1 : n }}
              transition={{ delay: i * 0.025 }}
            />
          ))}
        </div>
        {role === 2 ? (
          <button onClick={() => set(!marked)}>
            {marked ? (
              <>
                <Check />
                Present · Undo
              </>
            ) : (
              "Mark student A present"
            )}
          </button>
        ) : (
          <button onClick={() => choose(2)}>
            Teacher view <ArrowRight />
          </button>
        )}
      </motion.div>
    </>
  );
}
const stops = ["Pokhara", "Kathmandu", "Chitwan"];
function Travel() {
  const [anchor, select] = useState(0),
    [radius, range] = useState(120),
    [step, set] = useState(0);
  const destinations = nearby(anchor, radius);
  return (
    <>
      <div className="row">
        <MapPin />
        <select
          aria-label="Starting place"
          value={anchor}
          onChange={(e) => {
            select(+e.target.value);
            set(0);
          }}
        >
          {stops.map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <svg
        viewBox="0 0 320 100"
        className="trip"
        aria-label="Illustrative itinerary route"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke="#5c8d8433"
            d={
              "M0 " +
              i * 10 +
              "Q40 " +
              (100 - i * 6) +
              " 130 " +
              i * 7 +
              "T320 " +
              i * 10
            }
          />
        ))}
        <motion.path
          key={anchor + ":" + step}
          d={"M18 75 Q80 " + anchor * 30 + " 147 55 T296 18"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9 }}
        />
        {[
          [18, 75],
          [147, 55],
          [296, 18],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" fill="currentColor" />
        ))}
      </svg>
      {step === 0 ? (
        <>
          <label>
            Nearby places · {radius} km
            <input
              type="range"
              min="5"
              max="160"
              aria-label="Search radius"
              value={radius}
              onChange={(e) => range(+e.target.value)}
            />
          </label>
          <p>
            {destinations.map((d) => d.name).join(" · ") ||
              "Increase the radius to find a stop."}
          </p>
        </>
      ) : (
        <p aria-live="polite">
          {step === 1
            ? "Day 1 · " +
              stops[anchor] +
              " → " +
              destinations[0]?.name +
              " · Day 2 → " +
              (destinations[1]?.name || stops[anchor])
            : "Demo booking pending · Provider collects payment. No charge or reservation."}
        </p>
      )}
      <button
        disabled={!destinations.length}
        onClick={() => set((step + 1) % 3)}
      >
        {["Build sample trip", "Mock checkout", "Start again"][step]}{" "}
        <ArrowRight />
      </button>
    </>
  );
}
function Grains() {
  const [idx, select] = useState(3);
  return (
    <>
      <div className="row">
        <Wheat />
        <select
          aria-label="Rice variety"
          value={idx}
          onChange={(e) => select(+e.target.value)}
        >
          {rice.map(([s], i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="grains" key={idx}>
        {Array.from({ length: 26 }, (_, i) => (
          <motion.i
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1, rotate: 31 * i + idx * 60 }}
            transition={{ delay: i * 0.01 }}
            style={{ width: idx === 0 ? 13 : 9 }}
          />
        ))}
      </div>
      <small>Test accuracy / 2,250 images</small>
      {["VGG16", "Swin-T"].map((s, i) => (
        <div className="metric" key={s}>
          <div className="row">
            {s}
            <b>{rice[idx][i + 1]}%</b>
          </div>
          <motion.i
            initial={{ width: 0 }}
            whileInView={{ width: rice[idx][i + 1] + "%" }}
          />
        </div>
      ))}
    </>
  );
}
function Ct() {
  const [step, choose] = useState(0);
  return (
    <>
      <div className="row">
        <ScanLine />
        <small>Synthetic / research</small>
      </div>
      <div className="scan" key={step}>
        {step === 0 ? (
          <svg viewBox="0 0 210 130" aria-label="Abstract scan illustration">
            <ellipse cx="105" cy="65" rx="94" ry="60" fill="#989ca7" />
            <ellipse cx="105" cy="65" rx="86" ry="52" fill="#292f40" />
            <ellipse cx="62" cy="54" rx="38" ry="30" fill="#848994" />
            <ellipse cx="150" cy="62" rx="24" ry="30" fill="#606675" />
            <circle cx="105" cy="96" r="15" fill="#dbdee4" />
            <circle cx="105" cy="96" r="7" fill="#576079" />
            <path fill="#a7adbd" d="M66 80Q94 45 124 63T157 78Z" />
            <path stroke="#7196ff" strokeWidth="2" d="M0 0H210" />
          </svg>
        ) : (
          <div className={"matrix x" + step}>
            {Array.from({ length: 36 }, (_, i) => (
              <motion.i
                key={i}
                initial={{ opacity: 0 }}
                animate={{
                  opacity:
                    step === 1
                      ? 0.18 + ((i * 13) % 17) / 21
                      : i === 0
                        ? 1
                        : 0.3,
                }}
                transition={{ delay: i * 0.014 }}
              />
            ))}
          </div>
        )}
      </div>
      <p>
        {
          [
            "Group CT slices by patient",
            "Extract features with four backbones",
            "Compare 4 × 9 pipelines",
            "ResNet-50 + KNN · 98.60% ± 1.30% accuracy",
          ][step]
        }
      </p>
      <button onClick={() => choose((step + 1) % 4)}>
        {
          [
            "Extract features",
            "Compare classifiers",
            "Show study result",
            "Replay",
          ][step]
        }{" "}
        <ArrowRight />
      </button>
    </>
  );
}
export function Lab({ id }: { id: number }) {
  const Panel = [Campus, Travel, Grains, Ct][id];
  return (
    <div className={"stage lab" + id}>
      <div className="panel">
        <Panel />
      </div>
      <small>
        {
          [
            "Portal simulation · Sample records",
            "Local simulation · Sample distances",
            "Illustrated grains · Reported results",
            "Pipeline simulation · No inference",
          ][id]
        }
      </small>
    </div>
  );
}
const workflows = [
  [
    "Sign in",
    "Enter credentials",
    "Compare password hash",
    "Verify JWT",
    "Open role portal",
  ],
  [
    "Attendance",
    "Choose a class",
    "Submit AD and BS dates",
    "Check role",
    "Save batch",
    "Record audit",
  ],
  [
    "Fees",
    "Allocate charges",
    "Record amount",
    "Update balance",
    "Issue receipt",
  ],
  [
    "Results",
    "Select exam",
    "Enter grades",
    "Link result to student",
    "Read report card",
  ],
  [
    "Assignments",
    "Choose a class",
    "Publish work",
    "Student submits",
    "Teacher grades",
  ],
  [
    "College scope",
    "Read session",
    "Resolve college ID",
    "Filter records",
    "Return scoped view",
  ],
  [
    "Offline sync · Proposal",
    "Queue locally",
    "Reconnect",
    "Check for duplicates",
    "Confirm write",
  ],
  [
    "Assistant · Concept",
    "Ask a question",
    "Check permissions",
    "Retrieve allowed context",
    "Respond",
  ],
];
export function Workflows() {
  const [n, pick] = useState(1),
    [i, next] = useState(1);
  return (
    <section className="section">
      <h3>Campus workflows</h3>
      <select
        aria-label="Workflow"
        value={n}
        onChange={(e) => {
          pick(+e.target.value);
          next(1);
        }}
      >
        {workflows.map(([s], k) => (
          <option key={s} value={k}>
            {s}
          </option>
        ))}
      </select>
      <div className="nodes">
        {workflows[n].slice(1).map((s, k) => (
          <button
            aria-pressed={k + 1 === i}
            key={s}
            onClick={() => next(k + 1)}
          >
            {k + 1}. {s}
          </button>
        ))}
      </div>
      <button
        className="under"
        onClick={() => next((i % (workflows[n].length - 1)) + 1)}
      >
        Next step <ArrowRight />
      </button>
      <p>
        {n >= 6
          ? "This is an illustrative design. I could not verify this flow in the public ERP version."
          : "Select a step or advance through the sequence. The portal demonstration above uses synthetic records."}
      </p>
    </section>
  );
}
const entities = [
  [
    ["College", "Each college groups many users and classes."],
    [
      "Student",
      "A class can have many students. Parent and class references link profiles.",
    ],
    [
      "Attendance",
      "Each row points to a student, marking user and college. Subject is optional.",
    ],
    [
      "Fee allocation",
      "A student can have many allocations. Each refers to a fee structure.",
    ],
    [
      "Payment",
      "Many payments can refer to one allocation. The remaining balance changes with the receipt.",
    ],
  ],
  [
    ["Place", "The destination catalogue contains places within countries."],
    [
      "Bucket list",
      "Each item links a traveller and a place, with ordering hints.",
    ],
    ["Trip day", "A plan contains ordered days. Each day groups legs."],
    ["Leg", "A leg can reference a place, a service listing or a custom stop."],
    [
      "Booking",
      "Checkout uses linked services. A free-text stop cannot generate a booking.",
    ],
  ],
];
export function MapView({
  project,
  entity = false,
}: {
  project: Project;
  entity?: boolean;
}) {
  const [n, pick] = useState(0);
  const [playing, play] = useState(false);
  const rows = entity
    ? entities[project.slug === "digital-campus" ? 0 : 1]
    : project.flow;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (n === rows.length - 1) play(false);
      else pick(n + 1);
    }, 5200);
    return () => clearTimeout(timer);
  }, [n, playing, rows.length]);
  return (
    <div>
      {entity && <h4>Explore relationships</h4>}
      <div className="nodes">
        {rows.map(([name], i) => (
          <button
            key={name}
            aria-pressed={i === n}
            onClick={() => {
              play(false);
              pick(i);
            }}
          >
            {name}
            <ChevronRight />
          </button>
        ))}
      </div>
      <motion.div
        aria-live="polite"
        initial={{ y: 6 }}
        animate={{ y: 0 }}
        className="readout"
      >
        <div className="storyControls">
          <small>
            Step {n + 1} / {rows.length}
          </small>
          <button
            onClick={() => {
              if (!playing && n === rows.length - 1) pick(0);
              play(!playing);
            }}
          >
            {playing
              ? "Pause"
              : n === rows.length - 1
                ? "Replay"
                : "Play steps"}
          </button>
        </div>
        <div className="storyRail" aria-hidden="true">
          {rows.map(([title], i) => (
            <i key={title} className={i <= n ? "filled" : ""} />
          ))}
        </div>
        <div key={n} className="explanationStep">
          <strong>{rows[n][0]}</strong>
          <p>{rows[n][1]}</p>
        </div>
      </motion.div>
      <details>
        <summary>Read all {entity ? "relationships" : "steps"}</summary>
        {rows.map(([s, t]) => (
          <p key={s}>
            <b>{s}. </b>
            {t}
          </p>
        ))}
      </details>
    </div>
  );
}
export function Explorer() {
  const [q, query] = useState(""),
    [kind, filter] = useState(""),
    [tech, tool] = useState(""),
    [sort, order] = useState("Featured");
  const [stats, set] = useState<
    Record<
      string,
      { stars: number; forks: number; updated: string; language: string }
    >
  >({});
  useEffect(() => {
    const ctrl = new AbortController();
    async function update() {
      try {
        const cache = JSON.parse(localStorage.repoCache || "{}");
        if (cache.data) set(cache.data);
        if (Date.now() - cache.time < 86400000) return;
        const data: typeof stats = {};
        for (let page = 1; page <= 10; page++) {
          const res = await fetch(
            "https://api.github.com/users/vivek0527/repos?type=owner&per_page=100&page=" +
              page,
            { signal: ctrl.signal },
          );
          if (!res.ok) return;
          const items = await res.json();
          for (const r of items)
            if (
              !r.fork &&
              !r.private &&
              r.size &&
              registry.some((p) => p.repo === r.name)
            )
              data[r.name] = {
                stars: r.stargazers_count,
                forks: r.forks_count,
                updated: r.pushed_at.slice(0, 10),
                language: r.language,
              };
          if (items.length < 100) break;
        }
        set(data);
        localStorage.repoCache = JSON.stringify({ time: Date.now(), data });
      } catch {
        return;
      }
    }
    update();
    return () => ctrl.abort();
  }, []);
  const all = registry.filter((p) => !p.repo.includes("/"));
  const rows = all.filter(
    (p) =>
      (!kind || kind === p.kind) &&
      (!tech || p.tools.split(" · ").includes(tech)) &&
      [p.name, p.repo, p.kind, p.intro, p.tools]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  if (sort === "Name") rows.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "Recent")
    rows.sort((a, b) =>
      (stats[b.repo]?.updated || "").localeCompare(
        stats[a.repo]?.updated || "",
      ),
    );
  return (
    <>
      <div className="filters">
        <input
          aria-label="Search public projects"
          placeholder="Search repositories"
          value={q}
          onChange={(e) => query(e.target.value)}
        />
        <select
          aria-label="Category"
          value={kind}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All categories</option>
          {all.map((p) => (
            <option key={p.kind}>{p.kind}</option>
          ))}
        </select>
        <select
          aria-label="Technology"
          value={tech}
          onChange={(e) => tool(e.target.value)}
        >
          <option value="">All technologies</option>
          {[...new Set(all.flatMap((p) => p.tools.split(" · ")))]
            .sort()
            .map((t) => (
              <option key={t}>{t}</option>
            ))}
        </select>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option>Featured</option>
          <option>Name</option>
          {!!Object.keys(stats).length && <option>Recent</option>}
        </select>
      </div>
      {rows.map((p) => {
        const s = stats[p.repo];
        return (
          <a className="repo" key={p.slug} href={"/projects/" + p.slug + "/"}>
            <div>
              {p.name}
              <small>
                {p.kind} / {p.status}
              </small>
            </div>
            <p>
              {p.intro}
              {s && (
                <small>
                  {s.language} · {s.updated} · {s.stars} stars · {s.forks} forks
                </small>
              )}
            </p>
            <ArrowRight />
          </a>
        );
      })}
      {!rows.length && (
        <button
          onClick={() => {
            query("");
            filter("");
            tool("");
          }}
        >
          No matches · Clear filters
        </button>
      )}
    </>
  );
}
