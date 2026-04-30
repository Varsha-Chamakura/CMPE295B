import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getGoals } from "../services/api";
import GoalCard from "../components/GoalCard";

export default function ClientGoals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("this_week");

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const data = await getGoals(user.id);
        setGoals(data || []);
      } catch (err) {
        console.error("Failed to load goals", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const completed = goals.filter((g) => g.status === "completed").length;
  const total = goals.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 text-sm">Loading goals...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">My Goals</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option value="this_week">This week</option>
          <option value="this_month">This month</option>
          <option value="all">All time</option>
        </select>
      </div>

      {goals.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-8">No goals found.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {goals.map((goal, i) => (
            <GoalCard key={i} goal={goal} />
          ))}
        </div>
      )}

      {/* Progress section */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Progress</span>
          <span className="text-sm text-gray-500">
            Completed {completed}/{total} ({pct}%)
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5">
          <div
            className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
