import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PC from "../C/PC";
import PF from "../C/PF";
import { slugify, GRID, usePagedLineups, LoadMore } from "../C/proHelpers";

// Handles two routes:
//   /pro/:tournamentSlug/:teamSlug/:playerSlug  -> player at one tournament (with team)
//   /pro/players/:playerSlug                    -> player across ALL tournaments
// Distinguished by which params are present.
export default function ProPlayer() {
  const { tournamentSlug, teamSlug, playerSlug } = useParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    map: null,
    utility: null,
    side: null,
    sortBy: "newest",
  });

  const crossTournament = !tournamentSlug; // /pro/players/:playerSlug

  const { lineups, total, loading, loadingMore, hasMore, loadMore, data } =
    usePagedLineups(`/player/${playerSlug}`, filters, {
      tournament: tournamentSlug,
      team: teamSlug,
    });

  // display name + team from this player's OWN thrower entry (not the lineup's primary thrower)
  const me = useMemo(
    () =>
      lineups
        .flatMap((l) => l.allThrowers || [])
        .find((p) => (p.nameSlug || slugify(p.name)) === playerSlug),
    [lineups, playerSlug],
  );
  const playerName = me?.name || playerSlug;
  const teamName = me?.team || teamSlug;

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
          onClick={() =>
            navigate(
              crossTournament ? "/pro" : `/pro/${tournamentSlug}/${teamSlug}`,
            )
          }
          className="text-gray-400 hover:text-white text-sm mb-3"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
          {!crossTournament && teamSlug && (
            <>
              <button
                onClick={() => navigate(`/pro/${tournamentSlug}/${teamSlug}`)}
                className="text-gray-400 hover:text-white hover:underline font-bold"
              >
                {teamName}
              </button>
              <span className="text-gray-600">/</span>
            </>
          )}
          <span>{playerName}</span>
        </h1>
        <p className="text-gray-400 text-sm mb-5">
          {total} lineups{crossTournament ? " across all tournaments" : ""}
        </p>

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
                onPlayerClick={(name) => {
                  if (crossTournament)
                    return navigate(`/pro/players/${slugify(name)}`);
                  // link to the team that player was on for THIS lineup
                  const p = (l.allThrowers || []).find((x) => x.name === name);
                  navigate(
                    `/pro/${tournamentSlug}/${slugify(p?.team || l.throwerTeam)}/${slugify(name)}`,
                  );
                }}
                onTeamClick={(team) =>
                  navigate(
                    crossTournament
                      ? `/pro/teams/${slugify(team)}`
                      : `/pro/${tournamentSlug}/${slugify(team)}`,
                  )
                }
              />
            ))}
          </div>
          <LoadMore hasMore={hasMore} loading={loadingMore} onLoad={loadMore} />
        </div>
      </div>
    </div>
  );
}
