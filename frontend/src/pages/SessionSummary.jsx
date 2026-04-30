import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSessionDetail } from "../services/api";
import { mockUsers } from "../services/mockData";

export default function SessionSummary() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const result = await getSessionDetail(sessionId);
        setData(result);
      } catch (err) {
        console.error("Failed to load session", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 text-sm">Loading session...</div>
      </div>
    );
  }

  if (!data || !data.session) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <p className="text-gray-400 text-sm">Session not found.</p>
        <button
          onClick={() => navigate(-1)}
          className="text-blue-500 text-sm hover:underline"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  const { session, extraction } = data;
  const coach = mockUsers[session.coachId];
  const date = new Date(session.date);
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto w-full">
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ←
        </button>
        <h1 className="text-xl font-bold text-gray-800">Session Summary</h1>
      </div>

      {/* Session Info */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">{formattedDate}</p>
            <p className="text-sm text-gray-500">
              {formattedTime} · {session.duration} min · with {coach?.name || "Coach"}
            </p>
          </div>
          <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-medium">
            {session.status}
          </span>
        </div>
        {extraction?.summary && (
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">{extraction.summary}</p>
        )}
      </div>

      {/* Goals / Highlights */}
      {extraction?.goals && extraction.goals.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-semibold text-gray-800 mb-3">Goals Set</h2>
          <ul className="flex flex-col gap-2">
            {extraction.goals.map((g, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-0.5 text-green-500 flex-shrink-0">✓</span>
                <div>
                  <span className="text-gray-700">{g.text}</span>
                  {g.dueDate && (
                    <span className="text-xs text-gray-400 ml-2">
                      Due: {new Date(g.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Notes */}
      {(extraction?.barriers?.length > 0 || extraction?.lifestyleNotes?.length > 0) && (
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-semibold text-gray-800 mb-3">Notes</h2>
          {extraction.barriers?.length > 0 && (
            <div className="mb-3">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Barriers
              </p>
              <ul className="flex flex-col gap-1">
                {extraction.barriers.map((b, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {extraction.lifestyleNotes?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Preferences
              </p>
              <ul className="flex flex-col gap-1">
                {extraction.lifestyleNotes.map((n, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Action Items */}
      {extraction?.actionItems?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-semibold text-gray-800 mb-3">Actions</h2>
          <ul className="flex flex-col gap-2">
            {extraction.actionItems.map((a, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center text-xs flex-shrink-0">
                  {i + 1}
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Export */}
      <button
        onClick={() => alert("Export CSV — coming soon when backend is connected.")}
        className="w-full border border-gray-200 text-gray-600 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors"
      >
        Export CSV
      </button>
    </div>
  );
}
