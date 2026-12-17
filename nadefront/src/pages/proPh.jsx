import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import PM from "../C/PM";
import { useTheme } from "../C/TC";

export default function ProPh() {
  const { theme } = useTheme();

  return (
    <div
      className={`flex min-h-dvh items-center justify-center overflow-hidden px-6 pt-22 pb-10 font-mono text-white ${theme === "light" ? "bg-gray-900" : "bg-[#0e0e1a]"}`}
    >
      <Helmet>
        <title>Tournaments – Coming Soon to Nadebase</title>
      </Helmet>

      <div className="relative flex flex-col text-center">
        <div className="absolute inset-0 blur-[120px] opacity-20 bg-gradient-to-br from-orange-500 via-purple-600 to-blue-500 rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <p className="mb-3 text-base font-bold uppercase tracking-[0.3em] text-orange-400">
            Coming soon
          </p>
          <h1 className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
            Tournaments
          </h1>
          <p className="mx-auto mt-4 max-w-md text-balance text-base leading-relaxed text-gray-400 sm:text-lg">
            Lineups from real pro matches, sorted by tournament, team and player
          </p>
        </motion.div>

        <div className="relative mt-10">
          <PM />
        </div>
      </div>
    </div>
  );
}
