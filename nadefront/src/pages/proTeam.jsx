import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PC from "../C/PC";
import PF from "../C/PF";
import { slugify, GRID, usePagedLineups, LoadMore } from "../C/proHelpers";

// /pro/:tournamentSlug/:teamSlug — one team's lineups at a tournament.
// Shows distinct players on this team as quick links (the server lists them from ALL
// of the team's lineups, not just the page that's loaded).
export default function ProTeam() {
  const { tournamentSlug, teamSlug } = useParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    map: null,
    utility: null,
    side: null,
    sortBy: "newest",
  });

  const { data, lineups, total, loading, loadingMore, hasMore, loadMore } =
    usePagedLineups(`/team/${teamSlug}`, filters, {
      tournament: tournamentSlug,
    });

  const players = data?.players || [];
  const teamName = data?.teamName || teamSlug;

  if (loading && !data)
    return (
      <div className="py-10 text-center text-gray-500 text-sm font-mono">
        Loading…
      </div>
    );

  return (
    <div className="pt-18 sm:pt-25 min-h-screen text-white font-mono px-3 pb-12">
      <div className="max-w-[110rem] mx-auto">
        <button
          onClick={() => navigate(`/pro/${tournamentSlug}`)}
          className="text-gray-400 hover:text-white text-sm mb-3"
        >
          ← Tournament
        </button>
        <h1 className="text-2xl font-bold mb-1">{teamName}</h1>
        <p className="text-gray-400 text-sm mb-4">{total} lineups</p>

        {players.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="text-xs text-gray-500 self-center">Players:</span>
            {players.map((p) => (
              <button
                key={p.slug}
                onClick={() =>
                  navigate(`/pro/${tournamentSlug}/${teamSlug}/${p.slug}`)
                }
                className="px-3 py-1 rounded-full border-2 border-slate-600 text-xs font-bold text-gray-300 hover:bg-slate-700"
              >
                {p.name}
              </button>
            ))}
          </div>
        )}

        {data?.locked && (
          <div className="text-orange-300 text-sm mb-4">
            This tournament is live — Supporter access required to view its
            lineups.
          </div>
        )}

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
                  navigate(
                    `/pro/${tournamentSlug}/${teamSlug}/${slugify(name)}`,
                  )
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
