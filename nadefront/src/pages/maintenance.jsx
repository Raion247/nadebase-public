import { motion } from "motion/react";
import { MD } from "../C/MD";
import LG from "../C/LG";

export default function Maintenance() {
  const isMobile = MD();

  const nInitialX = isMobile ? 124.5 : 153.5;
  const nInitialY = isMobile ? -15 : -20;
  const adeInitialX = isMobile ? 124.5 : 151;
  const bInitialY = isMobile ? 15 : 20;
  const baseInitialX = -135;

  return (
    // use h-dvh instead of h-screen because it tracks actual visible area and doesnt allow scroll on mobile
    <div className="flex items-center justify-center h-dvh bg-[#0e0e1a] text-white font-mono overflow-hidden">
      <div className="relative flex flex-col text-center justify-center">
        <div className="absolute inset-0 blur-[120px] opacity-20 bg-gradient-to-br from-orange-500 via-purple-600 to-blue-500 rounded-full" />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="text-orange-400 text-base font-bold tracking-[0.3em] uppercase mb-3"
        >
          Version 1.2
        </motion.p>

        {/* Logo: vector outlines, animated (see C/LG.jsx). font-size sets its size. */}
        <div className="flex justify-center text-6xl sm:text-[74px] text-white mb-3">
          <LG />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Under Maintenance
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-md mx-auto mt-4 leading-relaxed">
            New features, New lineups, New design
          </p>
        </motion.div>
      </div>
    </div>
  );
}
