"use client";
import { useState, useRef, useEffect } from "react";
import {
  School,
  GraduationCap,
  Presentation,
  Wallet,
  ArrowUpRight,
  Mountain,
  MapPin,
  ScanLine,
  Wheat,
} from "lucide-react";
import { featured } from "./registry";
const stats = [
  [
    ["13", "role-based portals"],
    ["1", "shared database"],
  ],
  [
    ["4", "Next.js apps"],
    ["1", "shared catalogue"],
  ],
  [
    ["98.78%", "Swin-T test accuracy"],
    ["75,000", "rice images"],
  ],
  [
    ["36", "model combinations"],
    ["4", "feature extractors"],
  ],
];
const summaries = [
  [
    "One campus, a different view for every role.",
    "I built a college ERP that checks permissions before showing a record. Mark attendance as a teacher and see what changes for a student.",
  ],
  [
    "From a saved place to a bookable trip.",
    "I connected the AI planner to a catalogue of real places in Nepal. Travellers can edit their route and book services linked to it.",
  ],
  [
    "Can a smaller model tell five rice varieties apart?",
    "I compared VGG16 and Swin-T on the same 11,250 test images. The transformer made 29 fewer mistakes, though it struggled more with Arborio.",
  ],
  [
    "Comparing ways to classify pancreatic CT scans.",
    "I paired four neural networks with nine classifiers. I kept each patient’s scans in one split so the models were tested on unseen patients.",
  ],
];
export function Summary({ id }: { id: number }) {
  const p = featured[id];
  return (
    <>
      <div className="eyebrow">
        <small>0{id + 1}</small>
        <small>{p.kind}</small>
      </div>
      <h3>
        <a href={"/projects/" + p.slug + "/"}>{p.name}</a>
      </h3>
      <p className="hook">{summaries[id][0]}</p>
      <p>{summaries[id][1]}</p>
      <dl className="facts">
        {stats[id].map(([num, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{num}</dd>
          </div>
        ))}
      </dl>
      <div className="stack">
        {p.tools
          .split(" · ")
          .slice(0, 4)
          .map((t) => (
            <span key={t}>{t}</span>
          ))}
      </div>
    </>
  );
}
function Campus() {
  return (
    <>
      <g className="paper">
        <rect x="48" y="66" width="575" height="325" rx="17" fill="#fff" />
        <path d="M49 111H600M133 112V390" stroke="#dde4ef" />
        <School x="68" y="77" width="23" height="23" />
        <text x="102" y="95" fontSize="16" fontWeight="650">
          Digital Campus
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x="63"
            y={136 + i * 32}
            width={i % 2 ? 46 : 57}
            height="8"
            rx="4"
            fill={i ? "#d7dfea" : "#4e64d4"}
          />
        ))}
        <text x="160" y="151" fontSize="22" fontWeight="600">
          Campus overview
        </text>
        {["Students", "Attendance", "Fees paid"].map((s, i) => (
          <g key={s} transform={"translate(" + (160 + 145 * i) + " 170)"}>
            <rect
              width="132"
              height="72"
              rx="9"
              fill={["#edf1fe", "#e6f5ee", "#fff0de"][i]}
            />
            <text x="13" y="24" fontSize="13">
              {s}
            </text>
            <text x="13" y="53" fontSize="22" fontWeight="600">
              {["362", "92.4%", "84%"][i]}
            </text>
          </g>
        ))}
        {[45, 61, 48, 73, 66, 77, 58, 71, 85, 62, 80, 91, 79, 93, 77, 87].map(
          (h, i) => (
            <rect
              className="campusBar"
              key={i}
              x={161 + 26 * i}
              y={359 - h}
              width="16"
              height={h}
              fill={i % 3 ? "#95b3f7" : "#4868cc"}
              rx="4"
              style={{ animationDelay: i * 65 + "ms" }}
            />
          ),
        )}
      </g>
      {[GraduationCap, Presentation, School, Wallet].map((Icon, i) => (
        <g key={i} transform={"translate(" + [121, 229, 393, 504][i] + " 0)"}>
          <g className="lanyard" style={{ animationDelay: -i * 1.27 + "s" }}>
            <path
              d={"M0 -12V" + [197, 278, 104, 185][i]}
              stroke="#3c5564"
              strokeWidth="2"
            />
            <g
              transform={"translate(-49 " + [189, 270, 96, 177][i] + ")"}
              className="paper"
            >
              <rect width="98" height="86" rx="12" fill="#fffbef" />
              <circle cx="49" cy="8" r="3" />
              <Icon x="34" y="20" width="30" height="30" />
              <text x="49" y="70" textAnchor="middle" fontSize="15">
                {["Student", "Teacher", "Principal", "Accounts"][i]}
              </text>
            </g>
          </g>
        </g>
      ))}
    </>
  );
}
function Trip() {
  return (
    <>
      <g className="paper">
        <rect x="117" y="58" width="504" height="324" rx="18" fill="#fffaf0" />
        <rect x="117" y="58" width="504" height="172" rx="18" fill="#17595a" />
        <Mountain x="142" y="76" width="25" height="25" color="#fff" />
        <text x="177" y="95" fontSize="17" fill="white">
          TravelBuddy
        </text>
        <text
          x="145"
          y="153"
          fontSize="33"
          fill="#fff6d6"
          fontFamily="Georgia"
          fontStyle="italic"
        >
          A week in Nepal
        </text>
        <rect
          x="144"
          y="178"
          width="292"
          height="30"
          rx="15"
          fill="#ffffff42"
        />
        <text x="162" y="198" fontSize="14" fill="white">
          Pokhara · 7 days · 2 guests
        </text>
      </g>
      <g className="paper">
        <rect x="34" y="195" width="300" height="202" rx="18" fill="#fffcf4" />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={"M44 " + (235 + 17 * i) + "q78 -41 123 0t149 -8"}
            stroke="#e8ebdc"
            fill="none"
          />
        ))}
        <path
          className="routeInk"
          d="M102 248Q178 191 238 280T150 346"
          pathLength="1"
          stroke="#e67837"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        {[
          [102, 248],
          [238, 280],
          [150, 346],
        ].map(([x, y], i) => (
          <g key={i} transform={"translate(" + x + " " + y + ")"}>
            <MapPin x="-11" y="-20" width="22" height="22" />
            <text y="20" textAnchor="middle" fontSize="15">
              {["Pokhara", "Kathmandu", "Chitwan"][i]}
            </text>
          </g>
        ))}
      </g>
      <g className="paper phoneTrip">
        <rect x="378" y="118" width="165" height="307" rx="26" fill="#123942" />
        <rect x="385" y="125" width="151" height="293" rx="21" fill="#fffaf0" />
        <rect x="431" y="132" width="58" height="10" rx="5" />
        <text x="399" y="175" fontSize="18" fontWeight="650">
          Your trip
        </text>
        <path d="M397 274V190H524V274Z" fill="#b4dce3" />
        <circle cx="485" cy="217" r="18" fill="#f98143" />
        <path d="M397 270L432 210L460 242L483 222L524 274H397" fill="#437d83" />
        <path d="M415 240L432 210L452 233L433 225Z" fill="white" />
        <text x="398" y="306" fontSize="14">
          Day 1 · Pokhara
        </text>
        <text x="398" y="334" fontSize="14">
          Day 2 · Chitwan
        </text>
        <rect x="397" y="361" width="127" height="34" rx="17" fill="#18595a" />
        <text x="460" y="382" textAnchor="middle" fontSize="13" fill="white">
          Plan route
        </text>
      </g>
    </>
  );
}
function Rice() {
  return (
    <>
      <Wheat x="50" y="47" width="30" height="30" />
      <text x="93" y="70" fontSize="19" fontWeight="600">
        Rice variety classifier
      </text>
      {["Arborio", "Basmati", "Ipsala", "Jasmine", "Karacadag"].map(
        (name, i) => (
          <g key={name} transform={"translate(" + (92 + i * 104) + " 0)"}>
            <rect
              x="-46"
              y="235"
              width="92"
              height="114"
              rx="18"
              fill="#fffcf3"
              className="paper"
            />
            <text y="379" fontSize="15" textAnchor="middle">
              {name}
            </text>
            {Array.from({ length: 12 }, (_, j) => (
              <g
                key={j}
                transform={
                  "translate(" +
                  ((j % 3) - 1) * 24 +
                  " " +
                  (260 + Math.floor(j / 3) * 22) +
                  ")"
                }
              >
                <ellipse
                  className="kernel"
                  rx={[7, 4, 6, 5, 7][i]}
                  ry={[9, 12, 11, 10, 9][i]}
                  fill={
                    ["#c78c36", "#bc642e", "#d4a44b", "#a27a40", "#85522d"][i]
                  }
                  style={
                    {
                      "--tx": 208 - i * 104 + Math.sin(j * 32 + i) * 125 + "px",
                      "--ty":
                        -120 -
                        Math.floor(j / 3) * 22 +
                        Math.cos(j * 12 + i) * 34 +
                        "px",
                      animationDelay: ((j * 3 + i) % 17) * 0.055 + "s",
                      rotate: j * 53 + i * 31 + "deg",
                    } as React.CSSProperties
                  }
                />
              </g>
            ))}
          </g>
        ),
      )}
    </>
  );
}
function Scan() {
  return (
    <>
      <ScanLine width="28" height="28" x="43" y="46" />
      <text x="83" y="66" fontSize="17">
        CT study · illustration
      </text>
      <g className="paper">
        <rect x="47" y="100" width="330" height="268" rx="18" fill="#293653" />
        <ellipse cx="212" cy="232" rx="146" ry="105" fill="#b9c3d9" />
        <ellipse cx="212" cy="232" rx="133" ry="93" fill="#53607b" />
        <ellipse cx="150" cy="213" rx="57" ry="43" fill="#99a5c1" />
        <ellipse cx="291" cy="225" rx="38" ry="54" fill="#8190ad" />
        <circle cx="212" cy="290" r="26" fill="#e7ebf5" />
        <circle cx="212" cy="290" r="12" fill="#6b7890" />
        <path
          d="M138 261Q206 190 293 224L282 244Q208 231 162 270Z"
          fill="#f4ce98"
        />
        <path
          className="scanRay"
          d="M59 135H365"
          stroke="#84f1ed"
          strokeWidth="3"
        />
      </g>
      <text x="410" y="133" fontSize="17" fontWeight="600">
        4 × 9 models
      </text>
      {Array.from({ length: 36 }, (_, i) => (
        <rect
          className="scanCell"
          key={i}
          x={410 + (i % 4) * 36}
          y={158 + Math.floor(i / 4) * 22}
          width="30"
          height="16"
          rx="4"
          fill="#6354a1"
          style={{ animationDelay: i * 0.068 + "s" }}
        />
      ))}
    </>
  );
}
export function Poster({ id, open }: { id: number; open: () => void }) {
  const Art = [Campus, Trip, Rice, Scan][id];
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, set] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      set(entry.isIntersecting),
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <button
      className={"poster" + (visible ? " running" : "")}
      ref={ref}
      aria-label={"Try " + featured[id].name + " demo"}
      onClick={open}
    >
      <svg aria-hidden="true" viewBox="0 0 600 440">
        <Art />
      </svg>
      <span>
        Try demo <ArrowUpRight />
      </span>
    </button>
  );
}
