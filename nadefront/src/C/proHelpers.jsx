// Shared helpers for the pro pages. Keep slug logic identical to the backend's slugMatch
// so URLs the frontend builds resolve correctly when hit directly.

import { useState, useEffect, useCallback, useRef } from "react";

export const API = import.meta.env.VITE_API_URL;

export function slugify(name) {
  return (name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const MAPS = [
  "Anubis",
  "Mirage",
  "Dust2",
  "Ancient",
  "Inferno",
  "Nuke",
  "Overpass",
  "Train",
];
export const UTILS = ["Smoke", "Flash", "HE", "Molotov"];
// parser stores lowercase types; map to the title-case the UI shows
export const TYPE_LABEL = {
  smoke: "Smoke",
  flash: "Flash",
  he: "HE",
  molotov: "Molotov",
};

// Client-side map/utility/side filters + sort. The list pages now filter on the server
// (usePagedLineups), so this is only for lists you already have in full.
export function applyFilters(lineups, { map, utility, side, sortBy }) {
  let out = lineups.filter((l) => {
    const mapOk =
      !map ||
      map === "all" ||
      (l.map || "").toLowerCase() === map.toLowerCase();
    const utilOk =
      !utility || (l.type || "").toLowerCase() === utility.toLowerCase();
    const sideOk = !side || (l.side || "").toLowerCase() === side.toLowerCase();
    return mapOk && utilOk && sideOk;
  });
  out = [...out].sort((a, b) => {
    if (sortBy === "oldest")
      return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0); // newest default
  });
  return out;
}

export const GRID =
  "grid p-2 min-[1770px]:p-0 grid-cols-1 min-[550px]:grid-cols-2 min-[820px]:grid-cols-3 min-[1150px]:grid-cols-4 min-[1550px]:grid-cols-5 min-[1760px]:grid-cols-6 gap-x-4 gap-y-2";

// Loads a lineup list from the backend 40 at a time, with the filters applied on the
// server (so filtering covers ALL lineups, not just the ones loaded so far).
//
//   const { data, lineups, total, loading, loadingMore, hasMore, loadMore, notFound } =
//     usePagedLineups(`/t/${slug}`, filters, { tournament: "..." });
//
//   path    -- "/t/<slug>", "/team/<slug>" or "/player/<slug>"
//   filters -- { map, utility, side, sortBy } from <PF>
//   extra   -- extra query params, e.g. { tournament, team }
//   data    -- the first page's full response (name, isCurrent, locked, players, ...)
//   total   -- how many lineups match the filters in total
export function usePagedLineups(path, filters, extra = {}) {
  const [state, setState] = useState({
    data: null,
    lineups: [],
    total: 0,
    cursor: null,
    loading: true,
    loadingMore: false,
    notFound: false,
    error: null,
  });
  const reqId = useRef(0); // ignores responses from a previous filter/page

  const key = JSON.stringify([
    path,
    filters?.map,
    filters?.utility,
    filters?.side,
    filters?.sortBy,
    extra,
  ]);

  const buildUrl = useCallback(
    (cursor) => {
      const p = new URLSearchParams();
      for (const [k, v] of Object.entries(extra)) if (v) p.set(k, v);
      if (filters?.map && filters.map !== "all") p.set("map", filters.map);
      if (filters?.utility) p.set("type", filters.utility.toLowerCase());
      if (filters?.side) p.set("side", filters.side.toUpperCase());
      if (filters?.sortBy === "oldest") p.set("sort", "oldest");
      if (cursor) p.set("cursor", cursor);
      const qs = p.toString();
      return `${API}/api/pro-lineups${path}${qs ? `?${qs}` : ""}`;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [key],
  );

  // first page -- reloads whenever the path or a filter changes
  useEffect(() => {
    const id = ++reqId.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    (async () => {
      try {
        const res = await fetch(buildUrl(null), { credentials: "include" });
        if (id !== reqId.current) return;
        if (res.status === 404)
          return setState((s) => ({ ...s, loading: false, notFound: true }));
        const body = await res.json();
        if (id !== reqId.current) return;
        if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
        setState({
          data: body,
          lineups: body.lineups || [],
          total: body.total ?? (body.lineups || []).length,
          cursor: body.nextCursor || null,
          loading: false,
          loadingMore: false,
          notFound: false,
          error: null,
        });
      } catch (e) {
        if (id !== reqId.current) return;
        console.error(e);
        setState((s) => ({ ...s, loading: false, error: e.message }));
      }
    })();
  }, [buildUrl]);

  // next page, appended (duplicates skipped)
  const loadMore = useCallback(async () => {
    if (!state.cursor || state.loadingMore || state.loading) return;
    const id = reqId.current;
    setState((s) => ({ ...s, loadingMore: true }));
    try {
      const res = await fetch(buildUrl(state.cursor), {
        credentials: "include",
      });
      const body = await res.json();
      if (id !== reqId.current) return; // filters changed meanwhile
      if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
      setState((s) => {
        const seen = new Set(s.lineups.map((l) => l._id));
        return {
          ...s,
          lineups: [
            ...s.lineups,
            ...(body.lineups || []).filter((l) => !seen.has(l._id)),
          ],
          cursor: body.nextCursor || null,
          loadingMore: false,
        };
      });
    } catch (e) {
      if (id !== reqId.current) return;
      console.error(e);
      setState((s) => ({ ...s, loadingMore: false, error: e.message }));
    }
  }, [buildUrl, state.cursor, state.loadingMore, state.loading]);

  return { ...state, hasMore: !!state.cursor, loadMore };
}

// Loads the next page automatically when it scrolls into view, with a button as a
// fallback. Put it right under the lineup grid.
export function LoadMore({ hasMore, loading, onLoad }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!hasMore || !ref.current || typeof IntersectionObserver === "undefined")
      return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoad();
      },
      { rootMargin: "800px" },
    ); // start loading a bit before the user reaches the end
    io.observe(ref.current);
    return () => io.disconnect();
  }, [hasMore, onLoad]);

  if (!hasMore) return null;
  return (
    <div ref={ref} className="py-8 text-center">
      <button
        onClick={onLoad}
        disabled={loading}
        className="px-4 py-2 rounded-lg border-2 border-slate-600 text-sm font-bold text-gray-300 hover:bg-slate-700 disabled:opacity-50"
      >
        {loading ? "Loading…" : "Load more"}
      </button>
    </div>
  );
}
