import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getSessions } from "../services/api";
import SessionCard from "../components/SessionCard";

export default function SessionsList() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getSessions(user.id).then((data) => {
      setSessions(data || []);
      setLoading(false);
    });
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto w-full">
      <h1 className="text-xl font-bold text-gray-800">Sessions</h1>
      {sessions.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-8">No sessions found.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {[...sessions].reverse().map((s) => (
            <SessionCard key={s.id} session={s} />
          ))}
        </div>
      )}
    </div>
  );
}
