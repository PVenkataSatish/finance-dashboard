import React, { useState } from "react";
import SummaryCards from "../components/SummaryCards";
import BalanceChart from "../components/BalanceChart";
import CategoryChart from "../components/CategoryChart";
import Transactions from "../components/Transactions";
import Insights from "../components/Insights";
import RoleSwitcher from "../components/RoleSwitcher";
import "../styles/dashboard.css";

const views = [
  { key: "overview", label: "Overview" },
  { key: "transactions", label: "Transactions" },
  { key: "analysis", label: "Analysis" },
];

function Dashboard() {
  const [activeView, setActiveView] = useState("overview");

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div>
          <p className="brand-eyebrow">Personal Finance</p>
          <h1 className="brand-title">Control Center</h1>
          <p className="brand-subtitle">
            Track daily spending, monitor income, and spot trends instantly.
          </p>
        </div>

        <RoleSwitcher />

        <nav className="sidebar-nav" aria-label="Dashboard sections">
          {views.map((view) => (
            <button
              key={view.key}
              type="button"
              className={activeView === view.key ? "nav-button active" : "nav-button"}
              onClick={() => setActiveView(view.key)}
            >
              {view.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="dashboard-main">
        <section className="dashboard-header">
          <h2>Finance Dashboard</h2>
          <p>
            A simple, fast workspace with clear numbers and actionable analysis.
          </p>
        </section>

        <SummaryCards />

        {activeView === "overview" && (
          <section className="content-grid">
            <article className="panel panel-chart">
              <h3>Balance Trend</h3>
              <BalanceChart />
            </article>
            <article className="panel panel-chart">
              <h3>Expense Split</h3>
              <CategoryChart />
            </article>
            <article className="panel panel-wide">
              <Insights />
            </article>
          </section>
        )}

        {activeView === "transactions" && (
          <section className="panel panel-wide">
            <Transactions />
          </section>
        )}

        {activeView === "analysis" && (
          <section className="content-grid analysis-grid">
            <article className="panel panel-chart">
              <h3>Balance Trend</h3>
              <BalanceChart />
            </article>
            <article className="panel panel-chart">
              <h3>Expense Split</h3>
              <CategoryChart />
            </article>
            <article className="panel panel-wide">
              <Insights />
            </article>
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;