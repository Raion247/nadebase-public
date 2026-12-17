import { useEffect, useId } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

// Animated "nadebase" logo drawn as vector outlines instead of text, so it looks the same at any
// zoom level, screen density or device (no font fallback, no pixel rounding of the letters).
//
// Letters are JetBrains Mono Bold outlines (the site's mono font), from its own font file. The font
// is SIL Open Font License 1.1: free to use, convert to outlines and ship in a site.
//
// Units are each font's own units (JetBrains Mono: 1000 per em). y is
// negative upward from the baseline. Size the logo with font-size on a parent (e.g. text-3xl).
//
// "n" and "b" are drawn as ONE path. When they overlap in the stacked mark, the browser fills the
// overlap as a single shape, so there is no doubled-up soft edge where they meet.

const VARIANTS = {
  maintenance: {
    upm: 1000,
    glyphs: {
      n: "M 77 0 L 77 -550 L 199 -550 L 199 -445 L 233 -445 L 199 -416 Q 199 -484 238.5 -522 Q 278 -560 347 -560 Q 428 -560 476.5 -506 Q 525 -452 525 -361 L 525 0 L 400 0 L 400 -348 Q 400 -398 374 -425 Q 348 -452 301 -452 Q 255 -452 228.5 -424 Q 202 -396 202 -344 L 202 0 Z",
      a: "M 239 10 Q 154 10 105 -35 Q 56 -80 56 -156 Q 56 -237 110 -281 Q 164 -325 263 -325 L 400 -325 L 400 -372 Q 400 -412 374 -434.5 Q 348 -457 303 -457 Q 262 -457 235 -439 Q 208 -421 203 -390 L 81 -390 Q 90 -468 151 -514 Q 212 -560 307 -560 Q 408 -560 466.5 -509.5 Q 525 -459 525 -373 L 525 0 L 404 0 L 404 -96 L 384 -96 L 404 -123 Q 404 -62 359 -26 Q 314 10 239 10 Z M 280 -84 Q 333 -84 366.5 -111 Q 400 -138 400 -181 L 400 -248 L 265 -248 Q 227 -248 204 -226 Q 181 -204 181 -168 Q 181 -129 207.5 -106.5 Q 234 -84 280 -84 Z",
      d: "M 253 10 Q 171 10 120.5 -47 Q 70 -104 70 -200 L 70 -349 Q 70 -446 120 -503 Q 170 -560 253 -560 Q 321 -560 361 -521.5 Q 401 -483 401 -416 L 373 -445 L 402 -445 L 398 -576 L 398 -730 L 523 -730 L 523 0 L 401 0 L 401 -105 L 373 -105 L 401 -134 Q 401 -67 361 -28.5 Q 321 10 253 10 Z M 297 -98 Q 345 -98 371.5 -126.5 Q 398 -155 398 -206 L 398 -344 Q 398 -395 371.5 -423.5 Q 345 -452 297 -452 Q 249 -452 222 -424 Q 195 -396 195 -344 L 195 -206 Q 195 -154 222 -126 Q 249 -98 297 -98 Z",
      e: "M 301 10 Q 231 10 179 -17 Q 127 -44 98.5 -92.5 Q 70 -141 70 -206 L 70 -344 Q 70 -409 98.5 -457.5 Q 127 -506 179 -533 Q 231 -560 301 -560 Q 370 -560 421.5 -533 Q 473 -506 501.5 -457.5 Q 530 -409 530 -344 L 530 -245 L 191 -245 L 191 -206 Q 191 -148 219 -118.5 Q 247 -89 302 -89 Q 344 -89 370 -103.5 Q 396 -118 403 -146 L 526 -146 Q 512 -75 450.5 -32.5 Q 389 10 301 10 Z M 409 -315 L 409 -345 Q 409 -402 382 -432.5 Q 355 -463 301 -463 Q 247 -463 219 -432 Q 191 -401 191 -344 L 191 -323 L 418 -325 Z",
      b: "M 347 10 Q 279 10 239 -28.5 Q 199 -67 199 -134 L 227 -105 L 199 -105 L 199 0 L 77 0 L 77 -730 L 202 -730 L 202 -576 L 198 -445 L 227 -445 L 199 -416 Q 199 -483 239 -521.5 Q 279 -560 347 -560 Q 430 -560 480 -503 Q 530 -446 530 -349 L 530 -200 Q 530 -104 480 -47 Q 430 10 347 10 Z M 303 -98 Q 351 -98 378 -126 Q 405 -154 405 -206 L 405 -344 Q 405 -396 378 -424 Q 351 -452 303 -452 Q 256 -452 229 -423.5 Q 202 -395 202 -344 L 202 -206 Q 202 -155 229 -126.5 Q 256 -98 303 -98 Z",
      s: "M 279 9 Q 216 9 169 -11 Q 122 -31 95.5 -66.5 Q 69 -102 67 -150 L 192 -150 Q 194 -124 217.5 -108 Q 241 -92 279 -92 L 323 -92 Q 369 -92 392 -110 Q 415 -128 415 -159 Q 415 -188 394.5 -204.5 Q 374 -221 331 -226 L 263 -236 Q 169 -249 125 -286 Q 81 -323 81 -397 Q 81 -474 133 -516.5 Q 185 -559 286 -559 L 324 -559 Q 416 -559 471 -518 Q 526 -477 530 -408 L 405 -408 Q 402 -430 380.5 -444 Q 359 -458 324 -458 L 286 -458 Q 243 -458 223.5 -442.5 Q 204 -427 204 -397 Q 204 -369 221 -355.5 Q 238 -342 276 -336 L 347 -326 Q 445 -312 491.5 -273.5 Q 538 -235 538 -160 Q 538 -80 483.5 -35.5 Q 429 9 323 9 Z",
    },
    advance: { n: 600, a: 600, d: 600, e: 600, b: 600, s: 600 },
    lineHeight: 1,
    // Baseline from the top of the 1em box: ascent 1020, descent 300 -> (1000 - 1320) / 2 + 1020,
    // minus 27 (the old 2px lift at 74px).
    baseline: 860 - 27,
    bScaleX: 1,
    // n's right leg (x 400) lands exactly on the b's stem (x 2400 + 77).
    start: { nX: 2400 + 77 - 400, nY: -270, bY: 270, aseX: -1824 },
    settle: { delay: 1, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    unfold: { delay: 1.45, duration: 0.8, ease: [0.65, 0, 0.35, 1] },
    fade: { delay: 1.45, duration: 0.35, ease: "easeOut" },
  },
};

// Parse each glyph once into [command, ...numbers] steps.
for (const v of Object.values(VARIANTS)) {
  v.steps = {};
  for (const [ch, d] of Object.entries(v.glyphs)) {
    const steps = [];
    for (const tok of d.split(" ")) {
      if (/[A-Z]/.test(tok)) steps.push([tok]);
      else steps[steps.length - 1].push(Number(tok));
    }
    v.steps[ch] = steps;
  }
  const a = v.advance;
  v.x = { n: 0, ade: a.n, b: a.n + a.a + a.d + a.e };
  v.x.ase = v.x.b + a.b;
  v.adeWidth = a.a + a.d + a.e;
  v.aseWidth = a.a + a.s + a.e;
  v.width = v.x.ase + v.aseWidth;
}

// Outline of one glyph as svg path data: stretched by sx, then moved to (x, baseline + dy).
function glyph(v, ch, x, dy, sx = 1) {
  let out = "";
  for (const [cmd, ...nums] of v.steps[ch]) {
    out += cmd;
    for (let i = 0; i < nums.length; i++) {
      const val = i % 2 ? nums[i] + v.baseline + dy : x + nums[i] * sx;
      out += " " + Math.round(val * 100) / 100;
    }
  }
  return out;
}

// A word made of letters laid out one after another from x.
function word(v, letters, x) {
  let out = "";
  for (const ch of letters) {
    out += glyph(v, ch, x, 0);
    x += v.advance[ch];
  }
  return out;
}

export default function LG({
  variant = "maintenance",
  still: stillProp = false,
  className = "",
}) {
  const v = VARIANTS[variant];
  const reduceMotion = useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const still = stillProp || !!reduceMotion;
  const { start } = v;

  const nX = useMotionValue(still ? 0 : start.nX);
  const nY = useMotionValue(still ? 0 : start.nY);
  const bY = useMotionValue(still ? 0 : start.bY);
  const adeX = useMotionValue(still ? 0 : start.nX);
  const aseX = useMotionValue(still ? 0 : start.aseX);
  const fade = useMotionValue(still ? 1 : 0);

  const nb = useTransform(
    [nX, nY, bY],
    ([x, y, by]) => glyph(v, "n", x, y) + glyph(v, "b", v.x.b, by, v.bScaleX),
  );

  useEffect(() => {
    if (still) return;
    const runs = [
      animate(nY, 0, v.settle),
      animate(bY, 0, v.settle),
      animate(nX, 0, v.unfold),
      animate(adeX, 0, v.unfold),
      animate(aseX, 0, v.unfold),
      animate(fade, 1, v.fade),
    ];
    return () => runs.forEach((r) => r.stop());
  }, [still, v, nX, nY, bY, adeX, aseX, fade]);

  // The viewBox grows equally above and below for taller line heights, like text does.
  const height = v.upm * v.lineHeight;
  return (
    <svg
      viewBox={`0 0 ${v.width} ${height}`}
      width={`${v.width / v.upm}em`}
      height={`${v.lineHeight}em`}
      overflow="visible"
      fill="currentColor"
      role="img"
      aria-label="nadebase"
      className={className}
    >
      {/* "ade" and "ase" slide out from behind their own boxes, like the old overflow-hidden spans */}
      <clipPath id={`${id}ade`}>
        <rect x={v.x.ade} y={-height} width={v.adeWidth} height={height * 3} />
      </clipPath>
      <clipPath id={`${id}ase`}>
        <rect x={v.x.ase} y={-height} width={v.aseWidth} height={height * 3} />
      </clipPath>
      <motion.path d={nb} />
      <g clipPath={`url(#${id}ade)`}>
        <motion.path
          d={word(v, "ade", v.x.ade)}
          style={{ x: adeX, opacity: fade }}
        />
      </g>
      <g clipPath={`url(#${id}ase)`}>
        <motion.path
          d={word(v, "ase", v.x.ase)}
          style={{ x: aseX, opacity: fade }}
        />
      </g>
    </svg>
  );
}
