import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PC from "../C/PC";
import PF from "../C/PF";
import { useTheme } from "../C/TC";
import { slugify, GRID, usePagedLineups, LoadMore } from "../C/proHelpers";

// /pro/teams/:teamSlug — a team's lineups across ALL tournaments.
export default function ProTeamAll() {
  const { teamSlug } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [filters, setFilters] = useState({
    map: null,
    utility: null,
    side: null,
    sortBy: "newest",
  });

  const { data, lineups, total, loading, loadingMore, hasMore, loadMore } =
    usePagedLineups(`/team/${teamSlug}`, filters);

  const teamName = data?.teamName || teamSlug;

  if (loading && !data)
    return (
      <div className="py-10 text-center text-gray-500 text-sm font-mono">
        Loading…
      </div>
    );

  return (
    <div
      className={`pt-18 sm:pt-25 min-h-screen text-white font-mono px-3 pb-12 ${theme === "light" ? "bg-gray-900" : "bg-[#0e0e1a]"}`}
    >
      <div className="max-w-[110rem] mx-auto">
        <button
          onClick={() => navigate("/pro")}
          className="text-gray-400 hover:text-white text-sm mb-3"
        >
          ← All tournaments
        </button>
        <h1 className="text-2xl font-bold mb-1">{teamName}</h1>
        <p className="text-gray-400 text-sm mb-5">
          {total} lineups across all tournaments
        </p>

        <PF filters={filters} setFilters={setFilters} />
        <div
          className={
            loading ? "opacity-50 transition-opacity" : "transition-opacity"
          }
        >
          {!loading && lineups.length === 0 && (
            <div className="text-gray-500 text-center py-10">
              No lineups match these filters.
            </div>
          )}
          <div className={GRID}>
            {lineups.map((l, i) => (
              <PC
                key={l._id}
                lineup={l}
                index={i}
                onPlayerClick={(name) =>
                  navigate(`/pro/players/${slugify(name)}`)
                }
                onTeamClick={() => {}}
              />
            ))}
          </div>
          <LoadMore hasMore={hasMore} loading={loadingMore} onLoad={loadMore} />
        </div>
      </div>
    </div>
  );
}
