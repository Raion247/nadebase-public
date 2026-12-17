import { useEffect, useRef } from "react";

// "Flashlight" dots. The whole background is a dot grid that is invisible, except in a
// circle around the mouse, which reveals it like a light. Desktop only: home.jsx doesn't
// load this on touch devices. The position is written straight to CSS variables, so moving
// the mouse doesn't re-render React.
// Cards marked with data-no-dots (e.g. the see-through layout card) are cut out of the light,
// so no dots show through them. Each one becomes a rectangle subtracted from the mask.
export default function DS() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let x = -9999;
    let y = -9999;
    let frame = 0;

    const SPOT =
      "radial-gradient(circle var(--spot) at var(--mx, -9999px) var(--my, -9999px), black 0%, rgba(0, 0, 0, 0.5) 45%, transparent 100%)";
    const BOX = "linear-gradient(black, black)";

    const draw = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${x - r.left}px`);
      el.style.setProperty("--my", `${y - r.top}px`);

      // the light first, then one solid box per card: the light minus all the boxes
      const boxes = [...document.querySelectorAll("[data-no-dots]")].map((c) =>
        c.getBoundingClientRect(),
      );
      const set = (prop, first, each) =>
        el.style.setProperty(prop, [first, ...boxes.map(each)].join(", "));
      set("mask-image", SPOT, () => BOX);
      set(
        "mask-position",
        "0 0",
        (b) => `${b.left - r.left}px ${b.top - r.top}px`,
      );
      set("mask-size", "100% 100%", (b) => `${b.width}px ${b.height}px`);
      set("mask-repeat", "no-repeat", () => "no-repeat");
      set("mask-composite", "subtract", () => "add");
      // Safari < 15.4 / old Chrome only know the prefixed names
      set("-webkit-mask-image", SPOT, () => BOX);
      set(
        "-webkit-mask-position",
        "0 0",
        (b) => `${b.left - r.left}px ${b.top - r.top}px`,
      );
      set(
        "-webkit-mask-size",
        "100% 100%",
        (b) => `${b.width}px ${b.height}px`,
      );
      set("-webkit-mask-repeat", "no-repeat", () => "no-repeat");
      set("-webkit-mask-composite", "source-out", () => "source-over");
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      queue();
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    // the page moves under a still mouse while scrolling
    window.addEventListener("scroll", queue, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", queue);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="dot-spot" aria-hidden="true" />;
}
