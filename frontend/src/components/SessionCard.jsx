import { useNavigate } from "react-router-dom";

export default function SessionCard({ session }) {
  const navigate = useNavigate();
  const date = new Date(session.date);
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-700">{formattedDate}</span>
        <span className="text-xs text-gray-400">{formattedTime} · {session.duration} min</span>
      </div>
      <p className="text-sm text-gray-600 line-clamp-2">{session.transcriptSummary}</p>
      <button
        onClick={() => navigate(`/session/${session.id}`)}
        className="self-start text-xs text-blue-500 font-medium hover:underline"
      >
        View Summary →
      </button>
    </div>
  );
}
