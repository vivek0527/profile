"use client";
import { useEffect, useRef } from "react";
function Cabin({ mini = false }: { mini?: boolean }) {
  return (
    <g transform={mini ? "scale(.51)" : "scale(1)"}>
      <g fill="#172f3b" transform="rotate(-27)">
        <rect x="-24" y="-3" width="48" height="7" rx="2" />
        {[-18, -9, 9, 18].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="-4"
            r="3.8"
            stroke="#112834"
            fill="#718183"
            strokeWidth="1.8"
          />
        ))}
      </g>
      <g className="pendulum">
        <path
          d="M0 0V13L-13 34V47H10"
          stroke="#163443"
          strokeWidth="5"
          fill="none"
        />
        <path d="M-45 49L-38 42H29L43 48V55H-45Z" fill="#193746" />
        <path
          d="M-51 53L-46 48H31L50 55L56 96L51 118L25 130L-42 124L-52 114L-56 92Z"
          fill="#b73218"
          stroke="#183543"
          strokeWidth="2"
        />
        <path
          d="M-49 53L27 54L32 98L26 126L-42 121L-51 110L-54 92Z"
          fill="#fb5125"
        />
        <path d="M-48 58L24 59L28 96L-52 93Z" fill="#142f3c" />
        <path d="M32 60L47 63L53 94L35 97Z" fill="#1d3642" />
        <path
          d="M-45 61H-26V90L-49 89ZM-21 61H-3V91H-21ZM2 62H21L24 92L2 91Z"
          fill="#7daab3"
        />
        <path
          d="M-45 61H-26L-48 79ZM-21 61H-3L-21 79ZM2 62H20L2 78Z"
          fill="#f8f1cf"
          opacity=".74"
        />
        <path d="M-51 96L28 100L27 104L-50 100Z" fill="#ffe7ba" />
        <path
          d="M-43 123L25 128L49 118L44 125L23 134L-40 128Z"
          fill="#193747"
        />
        <path d="M-23 60V122M0 61V124" stroke="#183443" strokeWidth="1.6" />
        <text
          x="6"
          y="118"
          fontSize="11"
          fontFamily="monospace"
          fill="#fff5dd"
          fontWeight="bold"
        >
          {mini ? "02" : "01"}
        </text>
      </g>
    </g>
  );
}
export default function Sky({ paused }: { paused: boolean }) {
  const root = useRef<HTMLDivElement>(null),
    car = useRef<SVGGElement>(null),
    far = useRef<SVGGElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const el = root.current!,
      compact = matchMedia("(max-width: 800px)"),
      reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      active = false,
      px = 0,
      py = 0,
      x = 0,
      y = 0;
    function tick(now: number) {
      elapsed.current += Math.min(50, now - (last || now));
      last = now;
      const t = elapsed.current / 1000;
      const move = (node: SVGGElement | null, u: number, offset: number) => {
        const cx = 420 + 1180 * u,
          cy = 872 - 300 * u - 252 * u * u + offset;
        node?.setAttribute("transform", "translate(" + cx + " " + cy + ")");
      };
      const phase = Math.sin(t * 0.27);
      move(
        car.current,
        compact.matches ? 0.61 + 0.13 * phase : 0.685 + 0.181 * phase,
        0,
      );
      move(
        far.current,
        compact.matches ? 0.411 - 0.092 * phase : 0.499 - 0.157 * phase,
        -12,
      );
      x += (px - x) * 0.05;
      y += (py - y) * 0.05;
      el.style.setProperty("--dx", x + "px");
      el.style.setProperty("--dy", y + Math.min(scrollY * 0.12, 85) + "px");
      frame = requestAnimationFrame(tick);
    }
    function start() {
      cancelAnimationFrame(frame);
      last = 0;
      const stop = !active || document.hidden || paused || reduce.matches;
      el.classList.toggle("still", stop);
      if (!stop) frame = requestAnimationFrame(tick);
    }
    function pointer(e: PointerEvent) {
      px = (e.clientX / innerWidth - 0.5) * 24;
      py = (e.clientY / innerHeight - 0.5) * 14;
    }
    const observer = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      start();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", start);
    reduce.addEventListener("change", start);
    window.addEventListener("pointermove", pointer);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", start);
      reduce.removeEventListener("change", start);
      window.removeEventListener("pointermove", pointer);
    };
  }, [paused]);
  return (
    <div className="sky" ref={root} aria-hidden="true">
      <div className="world">
        <div className="sunDisc" />
        <svg className="air" viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <path
              id="vapor"
              d="M0 60Q19 47 50 48Q65 35 98 40Q111 18 154 28Q180 2 222 22Q258 -3 292 28Q323 26 340 44L455 56L280 61L160 58Z"
            />
          </defs>
          <g className="drifting" fill="#fff9e6" opacity=".8">
            <use href="#vapor" transform="translate(538 136) scale(.89 .55)" />
            <use href="#vapor" transform="translate(1190 151) scale(1.2 .8)" />
            <use href="#vapor" transform="translate(730 376) scale(.8 .32)" />
            <use href="#vapor" transform="translate(1260 305) scale(1.1 .78)" />
          </g>
        </svg>
        <div className="terrain" />
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="air">
          <g className="flock">
            {[
              [810, 343, 1],
              [799, 267, 1.4],
              [824, 313, 0.8],
              [888, 245, 1],
              [923, 270, 0.65],
              [865, 295, 0.6],
            ].map(([x, y, s], i) => (
              <g
                key={x}
                transform={
                  "translate(" + x + " " + y + ") scale(" + s + ") rotate(-12)"
                }
              >
                <path
                  style={{ animationDelay: -i * 0.28 + "s" }}
                  d="M-13 -5Q-5 -6 0 0Q5 -7 13 -6Q5 -4 0 3Q-5 -3 -13 -5"
                  fill="#183844"
                />
              </g>
            ))}
          </g>
          <path
            d="M420 860 Q1010 710 1600 308"
            stroke="#203b47"
            strokeWidth="1.8"
            fill="none"
          />
          <g ref={far} transform="translate(1009 648)">
            <Cabin mini />
          </g>
          <path
            d="M420 872 Q1010 722 1600 320"
            stroke="#152f3b"
            strokeWidth="3.2"
            fill="none"
          />
          <g ref={car} transform="translate(1140 595)">
            <Cabin />
          </g>
        </svg>
      </div>
    </div>
  );
}
