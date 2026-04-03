import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function Insights() {
  const { transactions } = useContext(FinanceContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseTransactions = transactions.filter((t) => t.type === "expense");
  const expense = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);

  const expenseByCategory = expenseTransactions.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;
    return acc;
  }, {});

  const topCategory = Object.keys(expenseByCategory).reduce(
    (best, category) =>
      expenseByCategory[category] > (expenseByCategory[best] || 0) ? category : best,
    Object.keys(expenseByCategory)[0] || "N/A"
  );

  const savingsRate = income === 0 ? 0 : Math.round(((income - expense) / income) * 100);

  return (
    <div>
      <h3>Insights & Analysis</h3>
      <ul className="insight-list">
        <li className="insight-item">
          <strong>Top spending category:</strong> {topCategory}
        </li>
        <li className="insight-item">
          <strong>Savings rate:</strong> {savingsRate}% based on current entries
        </li>
        <li className="insight-item">
          <strong>Expense coverage:</strong> {income >= expense ? "Healthy" : "Needs attention"}
        </li>
      </ul>
    </div>
  );
}

export default Insights;