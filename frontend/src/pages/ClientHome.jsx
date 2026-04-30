import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getClientDashboard, getSessions } from "../services/api";
import StatCard from "../components/StatCard";

export default function ClientHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentSession, setRecentSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [dashData, sessions] = await Promise.all([
          getClientDashboard(user.id),
          getSessions(user.id),
        ]);
        setStats(dashData);
        if (sessions && sessions.length > 0) {
          setRecentSession(sessions[sessions.length - 1]);
        }
      } catch (err) {
        console.error("Failed to load dashboard", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto w-full">
      <div>
        <h1 className="text-xl font-bold text-gray-800">
          Hi, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-sm text-gray-500">Here's your weekly overview</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Adherence"
          value={stats?.adherencePercent ?? "--"}
          unit="%"
          color="blue"
        />
        <StatCard
          label="Completion"
          value={stats?.completionPercent ?? "--"}
          unit="%"
          color="green"
        />
        <StatCard
          label="Streak"
          value={stats?.streakDays ?? "--"}
          unit="days"
          color="orange"
        />
        <StatCard
          label="Sessions/wk"
          value={stats?.sessionsPerWeek ?? "--"}
          color="purple"
        />
      </div>

      {/* This Week Summary */}
      <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-3">
        <h2 className="font-semibold text-gray-800">This Week Summary</h2>

        {stats?.currentGoals && stats.currentGoals.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Goals
            </p>
            <ul className="flex flex-col gap-1">
              {stats.currentGoals.map((g, i) => (
                <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                  {g.text}
                  <span className="text-xs text-gray-400 ml-auto">{g.dueLabel}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {stats?.recentBarriers && stats.recentBarriers.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Barriers Identified
            </p>
            <ul className="flex flex-col gap-1">
              {stats.recentBarriers.map((b, i) => (
                <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        {stats?.recentActionItems && stats.recentActionItems.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Action Items
            </p>
            <ul className="flex flex-col gap-1">
              {stats.recentActionItems.map((a, i) => (
                <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}

        {recentSession && (
          <button
            onClick={() => navigate(`/session/${recentSession.id}`)}
            className="self-start text-sm text-blue-500 font-medium hover:underline mt-1"
          >
            View Session Details →
          </button>
        )}
      </div>

      {/* Upcoming Activities */}
      {stats?.upcomingActivities && stats.upcomingActivities.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-semibold text-gray-800 mb-3">Upcoming Activities</h2>
          <ul className="flex flex-col gap-2">
            {stats.upcomingActivities.map((act, i) => (
              <li key={i} className="flex items-center justify-between text-sm">
                <span className="text-gray-700 font-medium">{act.label}</span>
                <span className="text-gray-400 text-xs">{act.date}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
