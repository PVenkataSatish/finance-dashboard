import React, { useContext } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { FinanceContext } from "../context/FinanceContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function BalanceChart() {
  const { transactions } = useContext(FinanceContext);

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  let runningBalance = 0;
  const labels = [];
  const points = [];

  sortedTransactions.forEach((item) => {
    runningBalance += item.type === "income" ? item.amount : -item.amount;
    labels.push(new Date(item.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }));
    points.push(runningBalance);
  });

  const data = {
    labels,
    datasets: [
      {
        label: "Balance Trend",
        data: points,
        borderColor: "#1565c0",
        backgroundColor: "rgba(21, 101, 192, 0.15)",
        fill: true,
        tension: 0.35,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="chart-wrap">
      <Line data={data} options={options} />
    </div>
  );
}

export default BalanceChart;