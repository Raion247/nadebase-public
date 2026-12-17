import { useEffect, useState } from "react";
import NotFound from "../pages/notfound";
import useAuth from "../hooks/UA";

const AT = () => {
  const { user } = useAuth();
  const isAdmin = !!user?.isAdmin;
  const [pendingItems, setPendingItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // fetch pending lineups
  const fetchPending = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/pending-lineups`,
        {
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error("Failed to fetch pending lineups");
      setPendingItems(await res.json());
    } catch (err) {
      console.error("Error fetching pending lineups:", err);
      alert("Error fetching pending lineups");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) fetchPending();
  }, [isAdmin]);

  if (!isAdmin) return <NotFound />;

  // --- approve item ---
  const handleApprove = async (itemId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/approve/${itemId}`,
        {
          method: "POST",
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error("Failed to approve lineup");
      await fetchPending();
    } catch (err) {
      alert(err.message);
    }
  };

  // --- deny item ---
  const handleDeny = async (itemId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/deny/${itemId}`,
        {
          method: "POST",
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error("Failed to deny lineup");
      await fetchPending();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!unlocked) {
    return (
      <div className="pt-25 flex flex-col items-center gap-4 text-white">
        <h1 className="text-2xl font-bold">Admin Access</h1>
        <input
          type="password"
          value={enteredPassword}
          onChange={(e) => setEnteredPassword(e.target.value)}
          placeholder="Enter Admin Password"
          className="px-4 py-2 rounded bg-gray-800 border border-gray-600"
        />
        <button
          onClick={() => {
            if (enteredPassword === import.meta.env.VITE_ADP) {
              setUnlocked(true);
              fetchPending();
            } else {
              alert("Wrong password!");
            }
          }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg"
        >
          Unlock
        </button>
        <button
          onClick={() => navigate("/profile")}
          className="px-3 py-1 text-sm text-gray-400 underline"
        >
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="pt-25 px-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Pending Lineups</h1>

      {loading && <p>Loading...</p>}

      {pendingItems.length === 0 && !loading && (
        <p className="text-gray-400">No pending lineups</p>
      )}

      <div className="space-y-6">
        {pendingItems.map((item) => {
          const img1Url = item.src
            ? `${import.meta.env.VITE_API_URL}/api/i?key=${encodeURIComponent(item.src)}`
            : null;
          const img2Url = item.src2
            ? `${import.meta.env.VITE_API_URL}/api/i?key=${encodeURIComponent(item.src2)}`
            : null;

          return (
            <div
              key={item._id}
              className="p-4 bg-gray-800 rounded-xl shadow-md flex flex-col gap-4 items-start"
            >
              <div className="flex gap-2">
                {img1Url && (
                  <img
                    src={img1Url}
                    alt={item.title}
                    className="w-120 h-84 object-cover rounded-lg"
                  />
                )}
                {img2Url && (
                  <img
                    src={img2Url}
                    alt={`${item.title} - 2`}
                    className="w-120 h-84 object-cover rounded-lg"
                  />
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-sm text-gray-400">
                  {item.map} • {item.name} • {item.side} • {item.desc}
                  {item.desc2 && <> • {item.desc2}</>}
                </p>
                <p className="text-sm text-gray-400">{item.exp}</p>
                <p className="text-xs text-gray-500 mt-1">
                  By: {item.username}
                </p>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleApprove(item._id)}
                    className="px-4 py-1 bg-green-600 hover:bg-green-500 rounded-lg"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleDeny(item._id)}
                    className="px-4 py-1 bg-red-600 hover:bg-red-500 rounded-lg"
                  >
                    Deny
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AT;
