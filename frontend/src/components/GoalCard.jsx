const statusColors = {
  completed: "bg-green-100 text-green-700",
  in_progress: "bg-blue-100 text-blue-700",
  missed: "bg-red-100 text-red-700",
  new: "bg-gray-100 text-gray-600",
};

const statusDot = {
  completed: "bg-green-500",
  in_progress: "bg-blue-500",
  missed: "bg-red-500",
  new: "bg-gray-400",
};

export default function GoalCard({ goal }) {
  const { text, status, dueDate, dueLabel } = goal;
  const label = dueLabel || (dueDate ? `Due: ${new Date(dueDate).toLocaleDateString()}` : "");

  return (
    <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm p-3">
      <div
        className={`w-3 h-3 rounded-full flex-shrink-0 ${statusDot[status] || statusDot.new}`}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{text}</p>
        {label && <p className="text-xs text-gray-400">{label}</p>}
      </div>
      {status && (
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
            statusColors[status] || statusColors.new
          }`}
        >
          {status.replace("_", " ")}
        </span>
      )}
    </div>
  );
}
