import { useEffect, useState } from "react";
import { TbTargetArrow } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/UA";
import CC from "./CC";

export default function CS({ showNotification }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [challenges, setChallenges] = useState(() => {
    const cached = sessionStorage.getItem("activeChallenges");
    return cached ? JSON.parse(cached) : [];
  });
  const [loading, setLoading] = useState(() => {
    return !sessionStorage.getItem("activeChallenges");
  });
  const onboardingToShow = challenges
    .filter((c) => c.cadence === "onboarding" && !c.completed)
    .slice(0, 1);
  const dailyToShow = challenges
    .filter((c) => c.cadence === "daily" && !c.isPremium)
    .slice(0, 1);
  const weeklyToShow = challenges
    .filter((c) => c.cadence === "weekly" && !c.isPremium)
    .slice(0, 1);
  const monthlyToShow = challenges
    .filter((c) => c.cadence === "monthly" && !c.isPremium)
    .slice(0, 1);
  const premiumToShow = challenges.filter((c) => c.isPremium).slice(0, 1);

  const toShow = [
    ...onboardingToShow,
    ...dailyToShow,
    ...weeklyToShow,
    ...monthlyToShow,
    ...premiumToShow,
  ].slice(0, 4);

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/challenges`,
          {
            credentials: "include",
          },
        );
        if (!res.ok) throw new Error("Failed to fetch challenges");
        const data = await res.json();
        const challengeData = data.challenges || [];
        setChallenges(challengeData);
        sessionStorage.setItem(
          "activeChallenges",
          JSON.stringify(challengeData),
        );
      } catch (e) {
        showNotification?.("Failed to load challenges", "error");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const isPremiumUser = user?.paymentTier === "Supporter";

  if (loading)
    return (
      <div className="max-w-[110rem] mx-auto px-4 py-8">
        <div className="text-gray-500 text-sm">Loading challenges...</div>
      </div>
    );

  if (!challenges.length) return null;

  return (
    <div className="max-w-[99rem] mx-auto px-5 xs:px-10 -mt-10 mb-30 lg:mb-0 sm:mt-0 lg:mt-10 font-mono">
      <div className="flex flex-col xs:flex-row items-center justify-between mb-4">
        <h2 className="text-white text-center lg:text-left font-bold text-lg">
          Active Challenges
        </h2>
        <button
          onClick={() => navigate("/challenges")}
          className="relative z-10 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          All challenges →
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {toShow.map((c) => (
          <CC key={c._id} challenge={c} isPremiumUser={isPremiumUser} />
        ))}
      </div>

      {/* CTA strip */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 bg-gray-800/50 border border-gray-700/40 rounded-xl px-5 py-3">
        <div className="flex items-start gap-3">
          <TbTargetArrow size={20} className="mt-2 shrink-0" />
          <div className="sm:flex sm:flex-col gap-2 sm:gap-0 ">
            <p className="text-white text-sm font-bold">
              Complete challenges and earn rewards
            </p>
            <p className="text-gray-400 text-xs">
              Upload your match demos to track lineups and complete challenges
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate("/matches")}
          className="shrink-0 px-4 py-2 bg-blue-600/30 hover:bg-blue-500/30 border border-blue-600/40 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
        >
          Upload demo →
        </button>
      </div>
    </div>
  );
}
