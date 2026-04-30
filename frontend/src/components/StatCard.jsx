export default function StatCard({ label, value, unit, icon, color = "blue" }) {
  const colorMap = {
    blue: "text-blue-500",
    green: "text-green-500",
    orange: "text-orange-500",
    purple: "text-purple-500",
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-1">
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        {icon && <span>{icon}</span>}
        <span>{label}</span>
      </div>
      <div className={`text-3xl font-bold ${colorMap[color] || colorMap.blue}`}>
        {value}
        {unit && <span className="text-lg font-normal text-gray-400 ml-1">{unit}</span>}
      </div>
    </div>
  );
}
