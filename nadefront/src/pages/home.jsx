import { lazy, Suspense, useState } from "react";
import CBX from "../C/CBX";
import SD from "../C/SD";
import CD from "../C/CD";
import CS from "../C/CS";
import LR from "../C/LR";
import SU from "../C/SU";
import F from "../C/F";
import { useTheme } from "../C/TC";
import { useNotification } from "../C/noti";
import { Helmet } from "react-helmet-async";
import "../index.css";

// Mouse spotlight dots: desktop only. Loaded on demand, so phones and tablets never download
// or run it (touch screens have no cursor to light anything).
const DS = lazy(() => import("../C/DS"));
const hasMouse = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export default function Home() {
  const [spot] = useState(hasMouse);
  const { theme } = useTheme();
  const { showNotification, NotificationComponent } = useNotification();

  return (
    <div
      className={`relative min-h-screen text-white transition-colors duration-1000 ${theme === "light" ? "bg-gray-900" : "bg-[#0e0e1a]"}`}
    >
      <Helmet>
        <title>Nadebase – Start Building Your CS2 Lineup Collection</title>
      </Helmet>

      <div className="home-bg home-bg--spot" aria-hidden="true" />
      {spot && (
        <Suspense fallback={null}>
          <DS />
        </Suspense>
      )}

      <div className="relative pt-10 gpu-isolate">
        <CBX />
        <CS showNotification={showNotification} />
        <SD showNotification={showNotification} />
        <CD showNotification={showNotification} />
        <LR />
        {/*<SU showNotification={showNotification} />*/}
        <F />
      </div>

      <NotificationComponent />
    </div>
  );
}
