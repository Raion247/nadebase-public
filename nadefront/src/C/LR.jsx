import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { FaLock } from "react-icons/fa";
import { getNameStyle } from "../C/UC";
import { getLevelRGB } from "../C/LC";
import useAuth from "../hooks/UA";

const TIERS = [
  {
    level: 25,
    label: "Beginner",
    nameColor: "toxic",
    rewards: ["+1 daily upload", "+2 monthly", "+1 slot"],
  },
  {
    level: 50,
    label: "Intermediate",
    nameColor: "ocean",
    rewards: ["+1 daily upload", "+3 monthly", "+1 slot"],
  },
  {
    level: 75,
    label: "Advanced",
    nameColor: "rose",
    rewards: ["+1 daily upload", "+5 monthly", "+1 slot"],
  },
  {
    level: 100,
    label: "Expert",
    nameColor: "gold",
    rewards: ["+2 daily uploads", "+5 monthly", "+2 slots"],
  },
];

function StyledName({ id, children }) {
  const s = getNameStyle(id);
  return (
    <span
      className={`text-sm font-bold ${s.className || ""}`}
      style={s.className ? undefined : { color: s.color }}
    >
      {children}
    </span>
  );
}

function LevelsPanel() {
  const { user } = useAuth();
  const level = user?.level;

  return (
    <div
      data-no-dots
      className="flex w-full flex-col rounded-2xl border border-white/[0.06] bg-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-5">
        <div>
          <h3 className="text-base font-bold text-white sm:text-lg">
            Level up, unlock more
          </h3>
          <p className="text-[11px] text-white/45">
            Challenges and matches give XP
          </p>
        </div>
        {level ? (
          <span className="text-[11px] text-white/50">
            You:{" "}
            <span
              className="font-black"
              style={{ color: `rgb(${getLevelRGB(level).join(",")})` }}
            >
              Lv {level}
            </span>
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 p-4 sm:p-5">
        {TIERS.map((t) => {
          const rgb = getLevelRGB(t.level).join(",");
          const reached = level >= t.level;
          return (
            <div
              key={t.level}
              className="flex items-center gap-3 rounded-lg border px-3 py-2.5"
              style={{
                borderColor: `rgba(${rgb},0.25)`,
                background: `rgba(${rgb},0.05)`,
              }}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-black"
                style={{
                  color: `rgb(${rgb})`,
                  background: `rgba(${rgb},0.14)`,
                }}
              >
                {reached ? "✓" : t.level}
              </span>
              <div className="min-w-0 flex-1">
                <StyledName id={t.nameColor}>
                  {user?.displayName || t.label}
                </StyledName>
                <p className="truncate text-[11px] text-white/45">
                  {t.rewards.join(" · ")}
                </p>
              </div>
              {!reached && (
                <FaLock className="shrink-0 text-white/20" size={11} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function LR() {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative w-full font-mono mt-0">
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-12 md:gap-24 px-6 md:px-8 lg:px-25 w-full">
        {/* Left — rewards panel */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1, type: "spring" }}
          className="flex justify-center items-center w-full md:w-[55%] md:max-w-3xl"
        >
          <LevelsPanel />
        </motion.div>

        {/* Right — text */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1, type: "spring" }}
          className="flex flex-col justify-center h-70 w-full md:w-[50%] md:max-w-2xl text-center md:text-left"
        >
          <h2 className="text-2xl sm:text-4xl md:text-3xl lg:text-4xl font-bold">
            Level up and unlock more
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed mt-5">
            Upload lineups or parse your Faceit demos to complete challenges and
            earn XP. Unlock rewards and permanent bonuses to uploads and
            collections.
          </p>
          <button
            onClick={() => navigate("/challenges")}
            className="mt-6 self-center md:self-start px-4 py-2 bg-blue-600/30 hover:bg-blue-500/30 border border-blue-600/40 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            View challenges →
          </button>
        </motion.div>
      </div>
    </div>
  );
}
