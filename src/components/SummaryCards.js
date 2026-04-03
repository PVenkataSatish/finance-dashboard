import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function SummaryCards() {
  const { transactions } = useContext(FinanceContext);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;
  const totalCount = transactions.length;
  const avgExpense = Math.round(expense / Math.max(1, transactions.filter((t) => t.type === "expense").length));

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="cards">
      <div className="card">
        <p className="card-title">Net Balance</p>
        <p className="card-value">{formatCurrency(balance)}</p>
        <p className="card-note">Income minus expenses</p>
      </div>
      <div className="card">
        <p className="card-title">Total Income</p>
        <p className="card-value">{formatCurrency(income)}</p>
        <p className="card-note">Across all recorded transactions</p>
      </div>
      <div className="card">
        <p className="card-title">Total Expense</p>
        <p className="card-value">{formatCurrency(expense)}</p>
        <p className="card-note">Spending currently tracked</p>
      </div>
      <div className="card">
        <p className="card-title">Activity</p>
        <p className="card-value">{totalCount}</p>
        <p className="card-note">Avg expense {formatCurrency(avgExpense)}</p>
      </div>
    </div>
  );
}

export default SummaryCards;