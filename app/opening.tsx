"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Copy, Check, RotateCcw } from "lucide-react";
import { mail } from "./registry";

let visited = false;

export function Opening() {
  const scene = useRef<HTMLDialogElement>(null);
  const timer = useRef<number>(0);
  function finish() {
    window.clearTimeout(timer.current);
    scene.current?.close();
  }
  function play() {
    const el = scene.current;
    if (
      !el ||
      el.open ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    el.showModal();
    timer.current = window.setTimeout(() => el.close(), 2450);
  }
  useLayoutEffect(() => {
    const el = scene.current!;
    const first = !visited;
    visited = true;
    let quiet = false;
    try {
      quiet = localStorage.quick === "1";
    } catch {
      /* optional preference */
    }
    if (
      first &&
      !quiet &&
      document.querySelector(".vista") &&
      (!location.hash || location.hash === "#top") &&
      scrollY < 5
    )
      play();
    const key = (event: KeyboardEvent) => {
      if (
        el.open &&
        (event.key === "Escape" ||
          event.key === " " ||
          event.key === "Enter" ||
          event.ctrlKey ||
          event.metaKey)
      )
        finish();
    };
    window.addEventListener("keydown", key, true);
    return () => {
      window.removeEventListener("keydown", key, true);
      if (!el.isConnected) finish();
    };
  }, []);
  return (
    <>
      <button
        className="replayIntro"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "instant" });
          play();
        }}
      >
        <RotateCcw />
        Replay intro
      </button>
      <dialog
        className="opening"
        ref={scene}
        aria-label="Portfolio introduction"
        onCancel={finish}
        onWheel={finish}
        onTouchMove={finish}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) finish();
        }}
      >
        <div className="firstLight" aria-hidden="true">
          <div className="signature">
            <small className="salute">
              <b lang="ne">नमस्ते</b>
              <b>Hello</b>
              <b>Janakpur, Nepal</b>
            </small>
            <div>
              Vivek Kumar <em>Yadav</em>
            </div>
          </div>
          <div className="dawn">
            <svg viewBox="0 0 52 32">
              <path
                pathLength="1"
                d="M0 3h9l9 17 9-17h9L21 30h-7zM40 3h10L35 30H25z"
              />
            </svg>
          </div>
          <div className="peakWest" />
          <div className="peakEast" />
        </div>
        <button onClick={finish}>
          Skip intro <ArrowRight />
        </button>
      </dialog>
    </>
  );
}
export function EmailCopy() {
  const [status, setStatus] = useState("Copy email");
  const timeout = useRef<number>(0);
  async function copy() {
    try {
      await navigator.clipboard.writeText(mail);
      setStatus("Copied");
    } catch {
      const link = document.querySelector("a.mail");
      if (link) {
        const range = document.createRange();
        range.selectNodeContents(link);
        const selection = getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("Email selected");
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setStatus("Copy email"), 2200);
  }
  return (
    <button className="copyMail" onClick={copy} aria-live="polite">
      {status === "Copied" ? <Check /> : <Copy />}
      {status}
    </button>
  );
}
