"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Linkedin, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { profile, type PortfolioContent } from "@/lib/content";

export function TestimonialCarousel({
  testimonials,
  labels,
}: {
  testimonials: PortfolioContent["quotes"];
  labels: PortfolioContent["carousel"];
}) {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const running = !paused && !hover && !focus && !reduce;
  const count = testimonials.length;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % count), 8000);
    return () => clearInterval(timer);
  }, [running, count]);
  return (
    <div
      className="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setFocus(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
      }}
    >
      <div className="toolbar">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin />
          LinkedIn
        </a>
        <div>
          <button
            className="rotation"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? labels.play : labels.pause}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <button onClick={() => setActive((active + count - 1) % count)} aria-label={labels.previous}>
            <ChevronLeft />
          </button>
          <button onClick={() => setActive((active + 1) % count)} aria-label={labels.next}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="slides" aria-live={running ? "off" : "polite"}>
        {testimonials.map((q, i) => (
          <figure key={q.author} data-active={active === i}>
            <blockquote>“{q.quote}”</blockquote>
            <figcaption>
              <strong>{q.author}</strong>
              {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="tabs" role="group" aria-label={labels.select}>
        {testimonials.map((q, i) => (
          <button key={q.author} onClick={() => setActive(i)} aria-pressed={active === i}>
            {q.author}
          </button>
        ))}
      </div>
    </div>
  );
}
