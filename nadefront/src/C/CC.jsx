import { useEffect, useState } from "react";
import { FaLock, FaRegClock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import LP from "./LP";
import { getNameStyle, NAME_COLORS } from "./UC";

// Challenge card shared by the home page (CS) and the challenges page.

const CADENCE_LABELS = {
  onboarding: "Beginner",
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  premium_weekly: "Weekly",
  premium_monthly: "Monthly",
};

const XP_REWARDS = {
  daily: { easy: 200, medium: 300, hard: 500 },
  weekly: { easy: 1150, medium: 1350, hard: 2250 },
  monthly: { easy: 4000, medium: 6000, hard: 10000 },
  premium_weekly: { easy: 2300, medium: 2700, hard: 4500 },
  premium_monthly: { easy: 8000, medium: 12000, hard: 20000 },
  onboarding: { easy: 100, medium: 300, hard: 500 },
};

function useCountdown(endsAt) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const calc = () => {
      const diff = new Date(endsAt) - new Date();
      if (diff <= 0) {
        setTimeLeft("Expired");
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      if (h >= 24) {
        const d = Math.floor(h / 24);
        setTimeLeft(`${d}d ${h % 24}h`);
      } else {
        setTimeLeft(`${h}h ${m}m`);
      }
    };
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [endsAt]);
  return timeLeft;
}

// Per-tier colors. Full class names so Tailwind picks them up.
const TIERS = {
  teal: {
    text: "text-teal-400",
    line: "bg-teal-400/70",
    glow: "from-teal-500/[0.08]",
    border: "border-teal-500/20",
    chip: "text-teal-300 bg-teal-500/10 border-teal-500/25",
  },
  green: {
    text: "text-green-400",
    line: "bg-green-400/70",
    glow: "from-green-500/[0.08]",
    border: "border-green-500/20",
    chip: "text-green-300 bg-green-500/10 border-green-500/25",
  },
  yellow: {
    text: "text-yellow-400",
    line: "bg-yellow-400/70",
    glow: "from-yellow-500/[0.08]",
    border: "border-yellow-500/20",
    chip: "text-yellow-300 bg-yellow-500/10 border-yellow-500/25",
  },
  red: {
    text: "text-red-400",
    line: "bg-red-400/70",
    glow: "from-red-500/[0.08]",
    border: "border-red-500/20",
    chip: "text-red-300 bg-red-500/10 border-red-500/25",
  },
  // Changed from gold to violet so it can't be confused with medium
  premium: {
    text: "text-violet-300",
    line: "bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-500",
    glow: "from-violet-500/[0.14]",
    border: "border-violet-400/30",
    chip: "text-violet-200 bg-violet-500/15 border-violet-400/40",
  },
};

const tierFor = (c) =>
  c.cadence === "onboarding"
    ? TIERS.teal
    : c.isPremium
      ? TIERS.premium
      : c.difficulty === "easy"
        ? TIERS.green
        : c.difficulty === "medium"
          ? TIERS.yellow
          : TIERS.red;

export default function CC({ challenge, isPremiumUser, allChallenges = [] }) {
  const completedSlots = new Set(
    allChallenges
      .filter((c) => c.cadence === "onboarding" && c.completed)
      .map((c) => c.slot),
  );
  const prereqsRequired = challenge.requiresAllSlots?.length > 0;
  const prereqsMet =
    !prereqsRequired ||
    challenge.requiresAllSlots.every((s) => completedSlots.has(s));
  const isPrereqLocked = prereqsRequired && !prereqsMet;
  const [showImage, setShowImage] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const navigate = useNavigate();
  const timeLeft = useCountdown(challenge.endsAt);
  const isLocked = challenge.isPremium && !isPremiumUser;
  const anyLock = isLocked || isPrereqLocked;
  const progress = challenge.progress || 0;
  const target = challenge.statTarget || 1;
  const xpReward = XP_REWARDS[challenge.cadence]?.[challenge.difficulty] || 0;
  const pct =
    challenge.type === "stat" && challenge.statScope === "cumulative"
      ? Math.min(100, Math.round((progress / target) * 100))
      : null;
  const showProgress =
    !anyLock && !challenge.completed && pct !== null && target > 1;
  const tier = tierFor(challenge);

  const openLineup = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/by-codes?codes=${challenge.lineupCode}`,
      );
      const data = await res.json();
      const lineup = data.lineups?.[challenge.lineupCode];
      if (!lineup) return;
      const item = {
        id: lineup._id,
        code: lineup.code,
        title: lineup.title,
        src: lineup.src,
        ...(lineup.src2 && { src2: lineup.src2 }),
        map: lineup.map,
        name: lineup.name,
        desc: lineup.desc || "",
        exp: lineup.exp || "",
        ...(lineup.desc2 && { desc2: lineup.desc2 }),
        side: lineup.side,
      };
      const existing = JSON.parse(localStorage.getItem("favorites") || "[]");
      if (!existing.some((f) => f.id === item.id)) {
        localStorage.setItem("favorites", JSON.stringify([...existing, item]));
      }
      navigate("/collections");
    } catch (e) {}
  };

  return (
    <>
      <div
        className={`group relative h-full flex flex-col rounded-xl border overflow-hidden bg-card-alt transition-all duration-300 ${
          challenge.completed
            ? "border-green-500/40 shadow-[0_0_14px_0_rgba(74,222,128,0.12)]"
            : `${tier.border} hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]`
        }`}
      >
        {/* Tier accent: thin top line + soft glow */}
        <div className={`absolute inset-x-0 top-0 h-[2px] ${tier.line}`} />
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${tier.glow} to-transparent`}
        />

        {/* Header: one line, never wraps */}
        <div className="relative flex items-center justify-between gap-3 px-4 pt-4">
          <div className="flex items-center gap-1.5 min-w-0 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            <span className={tier.text}>
              {CADENCE_LABELS[challenge.cadence]}
            </span>
            <span className="text-gray-600">·</span>
            {challenge.isPremium ? (
              <span className="text-violet-300 truncate">
                <span className="text-yellow-300">★</span> Premium
              </span>
            ) : (
              <span className="text-gray-400 truncate">
                {challenge.difficulty}
              </span>
            )}
          </div>
          {challenge.cadence !== "onboarding" && timeLeft && (
            <span className="flex items-center gap-1 shrink-0 text-[11px] text-gray-500 whitespace-nowrap">
              <FaRegClock size={10} />
              {timeLeft}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="relative flex-1 px-4 pt-3 pb-4">
          <div
            className={
              anyLock
                ? "blur-[3px] opacity-40 select-none pointer-events-none"
                : ""
            }
          >
            <div className="flex items-start gap-2">
              {challenge.lineupCode ? (
                <button
                  onClick={openLineup}
                  className="text-white font-bold text-[15px] leading-snug underline underline-offset-2 decoration-white/30 hover:text-blue-300 transition-colors text-left"
                >
                  {challenge.title}
                </button>
              ) : (
                <p className="text-white font-bold text-[15px] leading-snug">
                  {challenge.title}
                </p>
              )}
              {(challenge.lineup?.src2 || challenge.lineup?.src) && (
                <button
                  onClick={() => {
                    setModalImageIndex(0);
                    setShowImage(true);
                  }}
                  className="mt-[3px] text-gray-400 hover:text-white transition-colors shrink-0"
                  title="View lineup"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path
                      fillRule="evenodd"
                      d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              )}
            </div>
            <p className="text-gray-400 text-xs leading-relaxed mt-1.5">
              {challenge.description}
            </p>

            {/* Name color reward */}
            {challenge.nameColorReward &&
              !challenge.completed &&
              (() => {
                const nameStyle = getNameStyle(challenge.nameColorReward);
                const colorEntry = NAME_COLORS.find(
                  (c) => c.id === challenge.nameColorReward,
                );
                return (
                  <p className="text-xs text-gray-500 mt-2">
                    Name color:{" "}
                    <span
                      className={`font-bold capitalize ${nameStyle.className || ""}`}
                      style={
                        nameStyle.className
                          ? undefined
                          : { color: nameStyle.color }
                      }
                    >
                      {colorEntry?.label || challenge.nameColorReward}
                    </span>
                  </p>
                );
              })()}
          </div>

          {/* Lock overlays (body only, header and XP stay visible) */}
          {isLocked && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-1 rounded-lg border border-violet-400/30 bg-card-alt/90 px-4 py-2">
                <span className="flex items-center gap-1.5 text-violet-300 text-sm font-bold">
                  <FaLock size={12} /> Premium
                </span>
                <span className="text-gray-400 text-[11px]">
                  Upgrade to access
                </span>
              </div>
            </div>
          )}
          {isPrereqLocked && (
            <div className="absolute inset-0 flex items-center justify-center px-3">
              <div className="flex flex-col items-center gap-1 rounded-lg border border-teal-400/30 bg-card-alt/90 px-4 py-2 text-center">
                <span className="flex items-center gap-1.5 text-teal-300 text-sm font-bold">
                  <FaLock size={12} /> Locked
                </span>
                <span className="text-gray-400 text-[11px]">
                  Complete all beginner challenges
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer: status/progress on the left, XP reward on the right */}
        <div className="relative px-4 pb-4">
          {showProgress && (
            <div className="w-full bg-white/[0.06] rounded-full h-1.5 mb-2.5">
              <div
                className="h-1.5 rounded-full bg-blue-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          )}
          <div
            className={`flex items-center justify-between gap-2 ${showProgress ? "" : "pt-3 border-t border-white/[0.06]"}`}
          >
            <div
              className={`min-w-0 text-xs whitespace-nowrap ${anyLock ? "blur-[2px] opacity-40" : ""}`}
            >
              {challenge.completed ? (
                <span className="flex items-center gap-1.5 font-bold text-green-400">
                  ✓ Completed
                  {challenge.completedAt && (
                    <span className="font-normal text-gray-500">
                      {new Date(challenge.completedAt).toLocaleDateString(
                        "en-GB",
                      )}
                    </span>
                  )}
                </span>
              ) : showProgress ? (
                <span className="text-gray-400">
                  <span className="text-white font-bold">
                    {typeof progress === "number"
                      ? Math.floor(progress * 10) / 10
                      : progress}
                  </span>{" "}
                  / {target}
                </span>
              ) : (
                <span className="text-gray-500">Not completed</span>
              )}
            </div>
            <span
              className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-bold tabular-nums ${
                challenge.completed
                  ? "text-green-300 bg-green-500/10 border-green-500/25"
                  : tier.chip
              }`}
            >
              +{xpReward.toLocaleString()}{" "}
              <span className="text-[10px] opacity-70">XP</span>
            </span>
          </div>
        </div>
      </div>

      <LP
        lineup={challenge.lineup}
        show={showImage}
        onClose={() => setShowImage(false)}
        modalImageIndex={modalImageIndex}
        setModalImageIndex={setModalImageIndex}
      />
    </>
  );
}
