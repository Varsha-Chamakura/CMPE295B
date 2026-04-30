export default function ClientRow({ client, isSelected, onClick }) {
  const stats = client.stats || {};
  const adherence = stats.adherencePercent ?? 0;
  const isLow = adherence < 60;
  const initials = client.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors text-left ${
        isSelected ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
      }`}
    >
      <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 truncate">{client.name}</p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{adherence}% adherence</span>
          {stats.streakDays > 0 && (
            <span className="text-xs text-orange-500">🔥 {stats.streakDays}d</span>
          )}
        </div>
      </div>
      {isLow && (
        <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium flex-shrink-0">
          low adherence
        </span>
      )}
    </button>
  );
}
