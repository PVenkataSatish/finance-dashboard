import React, { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

function Transactions() {
  const { transactions } = useContext(FinanceContext);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = transactions
    .filter((t) => t.category.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => (typeFilter === "all" ? true : t.type === typeFilter));

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div>
      <div className="transactions-header">
        <h3>Transaction History</h3>

        <div className="filters">
          <input
            placeholder="Search by category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{new Date(t.date).toLocaleDateString("en-IN")}</td>
                <td>{t.category}</td>
                <td>
                  <span className={`type-pill ${t.type}`}>{t.type}</span>
                </td>
                <td className={t.type === "income" ? "amount-income" : "amount-expense"}>
                  {t.type === "income" ? "+" : "-"}
                  {formatCurrency(t.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;