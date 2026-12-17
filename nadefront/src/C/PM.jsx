import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "./TC";

const TEAMS = [
  { name: "Vitality", logo: "/teams/vitality.webp" },
  { name: "NAVI", logo: "/teams/navi.webp" },
  { name: "Spirit", logo: "/teams/spirit.webp", white: true },
];

function BlankCard() {
  return (
    <div className="relative size-full overflow-hidden rounded-md border border-gray-700 bg-gray-800/40">
      <div className="flex size-full flex-col items-center justify-center motion-safe:animate-pulse">
        <div className="absolute top-2 right-2 size-2 rounded-full bg-gray-600" />
        <div className="mb-1.5 h-1.5 w-3/4 rounded bg-gray-700" />
        <div className="h-1.5 w-2/3 rounded bg-gray-700" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-3 bg-black/30" />
    </div>
  );
}

const EASE = [0.22, 1, 0.36, 1];

export default function PM() {
  const { theme } = useTheme();
  const still = useReducedMotion();
  const pageBg = theme === "light" ? "bg-gray-900" : "bg-[#0e0e1a]";

  return (
    <ul className="flex flex-col gap-5 sm:gap-6">
      {TEAMS.map((team, row) => {
        const delay = 0.5 + row * 0.2;
        return (
          <li
            key={team.name}
            className="flex items-center justify-center gap-7 sm:gap-12"
          >
            <motion.img
              src={team.logo}
              alt={team.name}
              initial={still ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay, ease: EASE }}
              className={`size-16 object-contain sm:size-20 ${team.white ? "brightness-0 invert" : ""}`}
            />
            {/* three cards, each overlapping the one before */}
            <div className="flex" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={
                    still ? false : { opacity: 0, x: `${-60 * i}%`, rotate: 0 }
                  }
                  animate={{ opacity: 1, x: 0, rotate: (i - 1) * 6 }}
                  transition={{
                    duration: 0.7,
                    delay: delay + 0.15,
                    ease: EASE,
                  }}
                  style={{ zIndex: i }}
                  className={`relative size-22 shrink-0 rounded-md shadow-lg shadow-black/50 sm:size-26 ${pageBg} ${i ? "-ml-9 sm:-ml-10" : ""}`}
                >
                  <BlankCard />
                </motion.div>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
