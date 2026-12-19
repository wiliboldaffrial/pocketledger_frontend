
import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  Plus,
  ArrowRight,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { useNavigate } from "react-router-dom";

const monthlyData = [
  { month: "Jul", income: 4500000, expense: 2800000 },
  { month: "Aug", income: 5200000, expense: 3100000 },
  { month: "Sep", income: 4800000, expense: 2600000 },
  { month: "Oct", income: 6000000, expense: 3500000 },
  { month: "Nov", income: 5500000, expense: 2900000 },
  { month: "Dec", income: 5000000, expense: 2500000 },
];

const recentTransactions = [
  {
    id: 1,
    name: "Monthly Salary",
    category: "Salary",
    date: "Dec 18, 2026",
    amount: 5000000,
    type: "income",
  },
  {
    id: 2,
    name: "Grocery Shopping",
    category: "Food & Groceries",
    date: "Dec 17, 2026",
    amount: 350000,
    type: "expense",
  },
  {
    id: 3,
    name: "Internet Bill",
    category: "Utilities",
    date: "Dec 16, 2026",
    amount: 250000,
    type: "expense",
  },
  {
    id: 4,
    name: "Freelance Project",
    category: "Side Income",
    date: "Dec 15, 2026",
    amount: 1200000,
    type: "income",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatCompactCurrency = (amount: number) => {
  if (amount >= 1000000) {
    return `Rp${(amount / 1000000).toFixed(1)}M`;
  }

  if (amount >= 1000) {
    return `Rp${(amount / 1000).toFixed(0)}K`;
  }

  return formatCurrency(amount);
};

export default function Dashboard() {
  const navigate = useNavigate();

  const totalBalance = 12500000;
  const totalIncome = 5000000;
  const totalExpense = 2500000;

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's an overview of your finances.
          </p>
        </div>

        <button
          onClick={() => navigate("/transactions")}
          className="hidden items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:flex"
        >
          <Plus size={18} />
          Add Transaction
        </button>
      </div>

      {/* Financial Summary */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5">

        {/* Total Balance */}
        <div className="col-span-2 rounded-2xl bg-emerald-600 p-4 text-white shadow-sm sm:p-5 lg:col-span-1 lg:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-emerald-100 sm:text-sm">
              Total Balance
            </p>

            <div className="rounded-lg bg-white/15 p-2">
              <Wallet size={18} />
            </div>
          </div>

          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {formatCurrency(totalBalance)}
          </h2>

          <p className="mt-2 text-xs text-emerald-100">
            Across all your accounts
          </p>
        </div>

        {/* Total Income */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 lg:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
              Total Income
            </p>

            <div className="rounded-lg bg-green-50 p-1.5 text-green-600 sm:p-2">
              <ArrowDownLeft size={18} />
            </div>
          </div>

          <h2 className="mt-3 text-lg font-bold text-slate-900 sm:text-2xl">
            {formatCompactCurrency(totalIncome)}
          </h2>

          <p className="mt-1 text-xs text-green-600">
            This month
          </p>
        </div>

        {/* Total Expense */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 lg:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
              Total Expense
            </p>

            <div className="rounded-lg bg-red-50 p-1.5 text-red-600 sm:p-2">
              <ArrowUpRight size={18} />
            </div>
          </div>

          <h2 className="mt-3 text-lg font-bold text-slate-900 sm:text-2xl">
            {formatCompactCurrency(totalExpense)}
          </h2>

          <p className="mt-1 text-xs text-red-600">
            This month
          </p>
        </div>
      </section>

      {/* Income and Expense Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">
              Financial Overview
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Income vs expenses
            </p>
          </div>

          <select
            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-600 outline-none focus:border-emerald-500 sm:px-3 sm:text-sm"
            defaultValue="6"
          >
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
          </select>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyData}
              margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 11 }}
                tickFormatter={(value) => `${value / 1000000}M`}
              />

              <Tooltip
                formatter={(value) => formatCurrency(Number(value))}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />

              <Bar
                dataKey="income"
                name="Income"
                fill="#16A34A"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="expense"
                name="Expense"
                fill="#EF4444"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex justify-center gap-5">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
            Income
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            Expense
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-slate-100 p-4 sm:p-6">
          <div>
            <h2 className="font-bold text-slate-900">
              Recent Transactions
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Your latest financial activity
            </p>
          </div>

          <button
            onClick={() => navigate("/transactions")}
            className="flex items-center gap-1 text-xs font-semibold text-emerald-600 transition hover:text-emerald-700 sm:text-sm"
          >
            View All
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {recentTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3 p-4 transition hover:bg-slate-50 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    transaction.type === "income"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {transaction.type === "income" ? (
                    <ArrowDownLeft size={20} />
                  ) : (
                    <ArrowUpRight size={20} />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {transaction.name}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {transaction.category} · {transaction.date}
                  </p>
                </div>
              </div>

              <p
                className={`shrink-0 text-sm font-semibold ${
                  transaction.type === "income"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
