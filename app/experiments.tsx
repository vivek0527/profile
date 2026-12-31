"use client";
import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Atom,
  Box,
  Network,
  Flame,
  Cloud,
  GitBranch,
  Braces,
  Layers,
  Workflow,
  Check,
  X,
  GraduationCap,
  DoorOpen,
  BookOpen,
  CalendarDays,
} from "lucide-react";
import { skills, featured, rice } from "./registry";

export function Toolkit() {
  const [active, choose] = useState(1);
  const [type, name, text, index] = skills[active],
    p = featured[index];
  const board = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return (
    <div className="toolkit">
      <h4>Skills in practice</h4>
      <p>Tap a tool to see how I used it. Drag a badge and let go.</p>
      <div ref={board} className="badges">
        {skills.map(([, tool], i) => {
          const Icon = [
            Braces,
            Atom,
            Box,
            Database,
            Network,
            Flame,
            Layers,
            Cloud,
            Workflow,
            GitBranch,
          ][i];
          return (
            <motion.button
              key={tool}
              drag={!reduced}
              dragConstraints={board}
              dragSnapToOrigin
              dragElastic={0.12}
              dragTransition={{ bounceStiffness: 240, bounceDamping: 13 }}
              whileDrag={{ scale: 1.08, rotate: 6, zIndex: 4 }}
              onDragStart={() => choose(i)}
              onClick={() => choose(i)}
              aria-pressed={i === active}
            >
              <Icon />
              {tool}
            </motion.button>
          );
        })}
      </div>
      <div aria-live="polite">
        <div className="skillStory" key={name}>
          <small>{type}</small>
          <h4>{name}</h4>
          <p>{text}</p>
          <a className="under" href={"/projects/" + p.slug + "/#architecture"}>
            {p.name}
            <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  );
}
function CampusTest() {
  const [teacher, set] = useState(true),
    [same, scope] = useState(true);
  const allowed = teacher && same;
  return (
    <>
      <div className="choices">
        {["Teacher", "Student"].map((v, i) => (
          <button
            key={v}
            aria-pressed={teacher === (i === 0)}
            onClick={() => set(i === 0)}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="choices">
        {["Own college", "Other college"].map((v, i) => (
          <button
            key={v}
            aria-pressed={same === (i === 0)}
            onClick={() => scope(i === 0)}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="gate" key={String(teacher) + same}>
        <GraduationCap />
        <i />
        <DoorOpen />
        <i className={allowed ? "" : "denied"} />
        <Database opacity={allowed ? 1 : 0.3} />
      </div>
      <output>
        {!teacher
          ? "Blocked. Students can view their attendance but cannot mark a class."
          : !same
            ? "Blocked. A teacher’s permissions only apply inside their own college."
            : "Allowed. The teacher can submit attendance for their own college."}
      </output>
    </>
  );
}
function TripTest() {
  const [checked, check] = useState(false);
  const places = ["Pokhara", "Bandipur", "Janakpur"];
  return (
    <>
      <small>Retrieved places</small>
      <p>{places.join("  ·  ")}</p>
      <small>Sample AI suggestions</small>
      <div className="tokens">
        {["Bandipur", "Moon Lake Resort", "Pokhara", "Cloud City"].map(
          (v, i) => {
            const valid = places.includes(v);
            return (
              <span
                key={v + checked}
                style={{ animationDelay: i * 0.1 + "s" }}
                className={checked ? (valid ? "match" : "miss") : ""}
              >
                {checked && (valid ? <Check /> : <X />)}
                {v}
              </span>
            );
          },
        )}
      </div>
      <button className="primary" onClick={() => check(!checked)}>
        {checked ? "Reset suggestions" : "Check against catalogue"}
      </button>
      <output>
        {checked
          ? "Two suggestions match. The other two are excluded because they weren’t in the retrieved list."
          : "Which two would you keep? The server can only accept names it retrieved."}
      </output>
    </>
  );
}
function GrainTest() {
  const [id, pick] = useState(3);
  const [name, a, b] = rice[id];
  const errors = [a, b].map((v) => Math.round((100 - v) * 22.5));
  const gap = errors[0] - errors[1];
  return (
    <>
      <label>
        Variety{" "}
        <select value={id} onChange={(e) => pick(+e.target.value)}>
          {rice.map(([v], i) => (
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <div key={id} className="compareCounts">
        {errors.map((count, i) => (
          <div key={i}>
            <b>
              {i ? "Swin-T" : "VGG16"} · {count} errors
            </b>
            <div>
              {Array.from({ length: count }, (_, k) => (
                <i key={k} style={{ animationDelay: k * 0.012 + "s" }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <output>
        {gap === 0
          ? "The models tied on " + name + "."
          : "Swin-T made " +
            Math.abs(gap) +
            (gap > 0 ? " fewer" : " more") +
            " mistakes on " +
            name +
            "."}{" "}
        Each grain represents one error in 2,250 test images.
      </output>
    </>
  );
}
function SplitTest() {
  const [grouped, set] = useState(false);
  return (
    <>
      <div className="choices">
        {["Mix slices", "Group by patient"].map((v, i) => (
          <button
            key={v}
            aria-pressed={grouped === !!i}
            onClick={() => set(!!i)}
          >
            {v}
          </button>
        ))}
      </div>
      {["Training", "Testing"].map((v, i) => (
        <div className="patient" key={v}>
          <small>{v}</small>
          <div>
            {(grouped ? ["AABB", "CCDD"] : ["ABCD", "ABCD"])[i]
              .split("")
              .map((ch, k) => (
                <motion.span
                  key={ch + k + grouped.toString()}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: k * 0.07 }}
                  data-person={ch}
                >
                  {ch}
                  {grouped ? (k % 2) + 1 : i + 1}
                </motion.span>
              ))}
          </div>
        </div>
      ))}
      <output>
        {grouped
          ? "No patients overlap. The model must generalize to people it hasn’t seen."
          : "All four patients appear in both groups. A familiar patient can make the test look easier."}
      </output>
    </>
  );
}
function ShopTest() {
  const [quantity, change] = useState(2),
    [paid, pay] = useState(50);
  const amount = quantity * 50;
  return (
    <>
      <label>
        Items sold · {quantity} at Rs 50
        <input
          type="range"
          min="1"
          max="6"
          value={quantity}
          onChange={(e) => {
            change(+e.target.value);
            pay(Math.min(paid, +e.target.value * 50));
          }}
        />
      </label>
      <div className="stock">
        {Array.from({ length: 6 }, (_, i) => (
          <Box key={i} opacity={i < 6 - quantity ? 1 : 0.15} />
        ))}
      </div>
      <label>
        Payment · Rs {paid}
        <input
          type="range"
          min="0"
          max={amount}
          step="10"
          value={paid}
          onChange={(e) => pay(+e.target.value)}
        />
      </label>
      <output>
        Bill of Rs {amount} · {6 - quantity} left in stock ·{" "}
        {amount === paid
          ? "Paid in full"
          : "Rs " + (amount - paid) + " outstanding"}
      </output>
    </>
  );
}
function DashboardTest() {
  const [on, set] = useState(false);
  return (
    <>
      <div className="choices">
        <button aria-pressed={!on} onClick={() => set(false)}>
          Signed out
        </button>
        <button aria-pressed={on} onClick={() => set(true)}>
          Signed in
        </button>
      </div>
      <div className="gate" key={String(on)}>
        <DoorOpen />
        <i className={on ? "" : "denied"} />
        <BookOpen opacity={on ? 1 : 0.25} />
        <CalendarDays opacity={on ? 1 : 0.25} />
      </div>
      <output>
        {on
          ? "Today’s example schedule · Algorithms at 10 AM, lab at 2 PM."
          : "The dashboard redirects to sign-in. Server checks must also protect each record."}
      </output>
    </>
  );
}
function CleanTest() {
  const [value, set] = useState(55);
  return (
    <>
      <div className="windowPane">
        <div
          className="dirtyPane"
          style={{ clipPath: "inset(0 0 0 " + value + "%)" }}
        />
        <i style={{ left: value + "%" }} />
      </div>
      <label>
        Reveal the clean window · {value}%
        <input
          type="range"
          value={value}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <output>
        The same view stays aligned as you move the divider. Only the visible
        portion of the top layer changes.
      </output>
    </>
  );
}
const lessons = [
  [
    "Who can mark attendance?",
    "Change the person and the college on the same request. A valid login only answers who made it.",
    "Why check twice?",
    "The portal decides which controls to show. The server checks the request again because someone can call an API directly.",
    "Tenant",
    "One college and its own records inside a shared system.",
  ],
  [
    "Can you trust a suggested stop?",
    "Retrieval gives the planner a shortlist. Validation checks what comes back before it can become a linked itinerary item.",
    "Why use the nearest saved place?",
    "Two distant stops can have a midpoint far from either one. Using the closest stop makes detours more useful.",
    "RAG",
    "Retrieval-augmented generation gives a model selected records to work with before it writes an answer.",
  ],
  [
    "Where did the model improve?",
    "A single accuracy figure hides differences between varieties. Switch from Jasmine to Arborio to see the trade-off.",
    "Why use the same test set?",
    "Changing the photos as well as the model would make it harder to explain which change caused the difference.",
    "Held-out set",
    "Images set aside for final evaluation, separate from training and model selection.",
  ],
  [
    "Why split by patient?",
    "Each letter identifies one fictional patient and each number a different slice. Watch which people appear on both sides.",
    "Why remove duplicates as well?",
    "Grouping keeps one person’s scans together. Removing repeated images also stops a repeated file from carrying extra weight.",
    "Data leakage",
    "A test is compromised when training exposes information that should have been reserved for evaluation.",
  ],
  [
    "What does a partial payment change?",
    "Start with six items on the shelf. Change the quantity sold, then move the payment slider without changing the sale.",
    "Why separate payments and sales?",
    "A customer may pay the rest tomorrow. Recording that payment as a new sale would count the items twice.",
    "Balance",
    "The amount still owed after recorded payments.",
  ],
  [
    "What does a session change?",
    "Switch between a visitor and a signed-in student. This example only changes the view and uses fictional records.",
    "Why wait for the session?",
    "Redirecting before the check finishes can send a signed-in student back to the login page.",
    "Session",
    "A way for an app to remember which user has signed in across requests.",
  ],
  [
    "What changed after cleaning?",
    "Slide across the illustrated window to compare the same area before and after a visit.",
    "Why pair images with a checklist?",
    "A photograph shows a visible difference. A checklist tells the customer which tasks are actually included.",
    "Clipping",
    "Showing part of a layer while keeping the rest of the picture in place.",
  ],
];
export function Experiment({ id }: { id: number }) {
  const Demo = [
    CampusTest,
    TripTest,
    GrainTest,
    SplitTest,
    ShopTest,
    DashboardTest,
    CleanTest,
  ][id];
  const [title, lead, why, reason, term, definition] = lessons[id];
  return (
    <section className={"experiment chapter-" + id} id="experiment">
      <div>
        <small>Interactive example</small>
        <h3>{title}</h3>
        <p>{lead}</p>
        <details>
          <summary>{why}</summary>
          <p>{reason}</p>
        </details>
        <details>
          <summary>{term} in plain English</summary>
          <p>{definition}</p>
        </details>
      </div>
      <div className="experimentBoard">
        <Demo />
      </div>
    </section>
  );
}
