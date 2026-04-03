import React, { useContext } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import { FinanceContext } from "../context/FinanceContext";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryChart() {
  const { transactions } = useContext(FinanceContext);

  const expenseByCategory = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

  const data = {
    labels: Object.keys(expenseByCategory),
    datasets: [
      {
        data: Object.values(expenseByCategory),
        backgroundColor: ["#1565c0", "#42a5f5", "#8e24aa", "#ef6c00", "#2e7d32"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="chart-wrap">
      <Pie data={data} options={options} />
    </div>
  );
}

export default CategoryChart;