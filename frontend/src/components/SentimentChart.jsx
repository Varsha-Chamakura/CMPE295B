import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SentimentChart({ sentiment }) {
  if (!sentiment) return null;
  const { positive = 0, neutral = 0, negative = 0 } = sentiment;

  const data = {
    labels: ["Positive", "Neutral", "Negative"],
    datasets: [
      {
        data: [
          Math.round(positive * 100),
          Math.round(neutral * 100),
          Math.round(negative * 100),
        ],
        backgroundColor: ["#22C55E", "#94A3B8", "#EF4444"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "65%",
    plugins: {
      legend: {
        position: "right",
        labels: { boxWidth: 12, font: { size: 12 } },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw}%`,
        },
      },
    },
  };

  return (
    <div className="relative h-36">
      <Doughnut data={data} options={options} />
    </div>
  );
}
