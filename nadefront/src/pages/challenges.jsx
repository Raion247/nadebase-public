import { useEffect, useState } from "react";
import { useContext } from "react";
import AuthContext from "../C/AC";
import ST from "../C/ST";
import CC from "../C/CC";
import F from "../C/F";
import { useTheme } from "../C/TC";
import { Helmet } from "react-helmet-async";

export default function Challenges() {
  const { user, paymentInfo } = useContext(AuthContext);
  const { theme } = useTheme();
  const [challenges, setChallenges] = useState([]);
  const hasPremiumChallenges = paymentInfo?.tier === "Supporter" || false;
  const [loading, setLoading] = useState(true);
  const completedIds = new Set(
    challenges?.filter((c) => c.completed).map((c) => c._id) || [],
  );
  const dailyStreak = user?.dailyStreak || 0;

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/challenges`,
          {
            credentials: "include",
          },
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        setChallenges(data.challenges || []);
      } catch {
        // fail silently
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const onboardingChallenges = challenges.filter(
    (c) => c.cadence === "onboarding",
  );
  const freeChallenges = challenges.filter(
    (c) => !c.isPremium && c.cadence !== "onboarding",
  );
  const premiumChallenges = challenges.filter((c) => c.isPremium);

  return (
    <div
      className={`flex flex-col pt-22 min-h-screen text-white font-mono px-4 ${theme === "light" ? "bg-gray-900" : "bg-[#0e0e1a]"}`}
    >
      <Helmet>
        <title>Challenges — Nadebase</title>
      </Helmet>
      <div className="max-w-7xl mx-auto w-full flex-grow pb-6">
        <h1 className="text-2xl font-bold mb-5">Challenges</h1>

        <div className="flex flex-col sm:flex-row gap-3 mb-8 p-4 border border-white/10 bg-gray-800/60 rounded-xl">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-orange-400 text-sm font-bold">1</span>
            </div>
            <div>
              <p className="text-white text-xs font-bold mb-0.5">
                Connect FACEIT
              </p>
              <p className="text-gray-400 text-xs">
                Link your FACEIT account on the matches page to import your
                recent games.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 flex-1">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-orange-400 text-sm font-bold">2</span>
            </div>
            <div>
              <p className="text-white text-xs font-bold mb-0.5">
                Upload your demo
              </p>
              <p className="text-gray-400 text-xs">
                Download your match demo from FACEIT and upload it on the
                matches page to parse it.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 flex-1">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-orange-400 text-sm font-bold">3</span>
            </div>
            <div>
              <p className="text-white text-xs font-bold mb-0.5">
                Complete challenges
              </p>
              <p className="text-gray-400 text-xs">
                Challenges are tracked automatically from your parsed demos.
                Only FACEIT matches count.
              </p>
            </div>
          </div>
        </div>

        {loading && (
          <div className="text-gray-500 text-sm">Loading challenges...</div>
        )}

        <div className="mb-5 w-full">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-4">
            {/* Explanation */}
            <div className="flex flex-col h-fit gap-2 border border-white/10 bg-gray-800/60 rounded-xl px-5 py-4 w-full max-w-2xl mx-auto lg:mx-0 lg:w-124 shrink-0">
              <span className="text-xl font-bold text-white">Daily Streak</span>
              <p className="text-sm text-gray-400 font-bold leading-relaxed">
                Complete a challenge every day to build your streak. Increased{" "}
                <span className="text-orange-400">XP bonus</span> for each day
                you continue the streak. Earn a{" "}
                <span className="text-orange-400">name color reward</span> at
                the end of the streak week!
              </p>
            </div>

            {/* Streak tabs */}
            <div className="flex-1">
              <ST
                streak={dailyStreak}
                ownedNameColors={user?.ownedNameColors || []}
                displayName={user?.displayName || null}
                layout="page"
              />
            </div>
          </div>
        </div>

        {!loading && freeChallenges.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-bold mb-4 text-white">
              Basic Challenges
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {freeChallenges.map((c) => (
                <CC
                  key={c._id}
                  challenge={c}
                  isPremiumUser={hasPremiumChallenges}
                />
              ))}
            </div>
          </div>
        )}

        {!loading && premiumChallenges.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-bold mb-4 text-violet-300">
              <span className="text-yellow-300">★</span> Premium Challenges
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {premiumChallenges.map((c) => (
                <CC
                  key={c._id}
                  challenge={c}
                  isPremiumUser={hasPremiumChallenges}
                />
              ))}
            </div>
          </div>
        )}

        {!loading && onboardingChallenges.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-4 text-teal-400">
              Getting Started
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {onboardingChallenges.map((c) => (
                <CC
                  key={c._id}
                  challenge={c}
                  isPremiumUser={hasPremiumChallenges}
                  allChallenges={challenges}
                />
              ))}
            </div>
          </div>
        )}

        {!loading && challenges.length === 0 && (
          <div className="text-gray-500 text-sm">
            No active challenges right now.
          </div>
        )}
      </div>
      <F />
    </div>
  );
}
