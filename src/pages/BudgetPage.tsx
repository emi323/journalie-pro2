import React, { useMemo, useState } from "react";

import {
  ArrowDownCircle,
  ArrowUpCircle,
  PiggyBank,
  Plus,
  Trash2,
  WalletCards,
} from "lucide-react";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type TransactionType = "income" | "expense" | "savings";

type Transaction = {
  id: number;
  name: string;
  amount: number;
  type: TransactionType;
  category: string;
};

const categoryColours = [
  "#9fb79b",
  "#c8bfdc",
  "#b7cad5",
  "#e8cfab",
  "#d8b0b5",
  "#b8d8bc",
];

function money(value: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(value);
}

export default function BudgetPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      name: "Pay",
      amount: 1600,
      type: "income",
      category: "Income",
    },
    {
      id: 2,
      name: "Groceries",
      amount: 120,
      type: "expense",
      category: "Food",
    },
    {
      id: 3,
      name: "Petrol",
      amount: 70,
      type: "expense",
      category: "Transport",
    },
    {
      id: 4,
      name: "Savings transfer",
      amount: 300,
      type: "savings",
      category: "Savings",
    },
  ]);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState("Food");

  const income = useMemo(
    () =>
      transactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0),
    [transactions],
  );

  const expenses = useMemo(
    () =>
      transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0),
    [transactions],
  );

  const savings = useMemo(
    () =>
      transactions
        .filter((transaction) => transaction.type === "savings")
        .reduce((total, transaction) => total + transaction.amount, 0),
    [transactions],
  );

  const remaining = income - expenses - savings;

  const spendingByCategory = useMemo(() => {
    const totals: Record<string, number> = {};

    transactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        totals[transaction.category] =
          (totals[transaction.category] ?? 0) + transaction.amount;
      });

    return Object.entries(totals).map(([name, value]) => ({
      name,
      value,
    }));
  }, [transactions]);

  const overviewData = [
    {
      name: "Money",
      Income: income,
      Expenses: expenses,
      Savings: savings,
    },
  ];

  function addTransaction(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!name.trim() || !numericAmount || numericAmount <= 0) {
      return;
    }

    setTransactions((current) => [
      {
        id: Date.now(),
        name: name.trim(),
        amount: numericAmount,
        type,
        category,
      },
      ...current,
    ]);

    setName("");
    setAmount("");
  }

  function deleteTransaction(id: number) {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id),
    );
  }

  return (
    <main className="budget-page">
      <header className="mb-8">
        <p className="therapy-eyebrow">Finance</p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight">My Money</h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 opacity-55">
          Track what comes in, what goes out and what you are saving.
        </p>
      </header>

      {/* SUMMARY */}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Income" value={income} icon={ArrowUpCircle} />

        <SummaryCard label="Expenses" value={expenses} icon={ArrowDownCircle} />

        <SummaryCard label="Savings" value={savings} icon={PiggyBank} />

        <SummaryCard label="Remaining" value={remaining} icon={WalletCards} />
      </section>

      {/* ADD TRANSACTION */}

      <section className="budget-card mt-6">
        <p className="therapy-eyebrow">Add transaction</p>

        <h2 className="mt-2 text-xl font-semibold">Record money</h2>

        <form
          onSubmit={addTransaction}
          className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5"
        >
          <input
            className="input input-bordered w-full"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="What was it?"
          />

          <input
            className="input input-bordered w-full"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Amount"
          />

          <select
            className="select select-bordered w-full"
            value={type}
            onChange={(event) => setType(event.target.value as TransactionType)}
          >
            <option value="income">Income</option>

            <option value="expense">Expense</option>

            <option value="savings">Savings</option>
          </select>

          <select
            className="select select-bordered w-full"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Housing</option>
            <option>Health</option>
            <option>Fun</option>
            <option>Income</option>
            <option>Savings</option>
            <option>Other</option>
          </select>

          <button type="submit" className="btn btn-primary">
            <Plus size={18} />
            Add
          </button>
        </form>
      </section>

      {/* CHARTS */}

      <section className="mt-6 grid gap-5 xl:grid-cols-2">
        <div className="budget-card">
          <p className="therapy-eyebrow">Overview</p>

          <h2 className="mt-2 text-xl font-semibold">Income vs spending</h2>

          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overviewData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  opacity={0.2}
                />

                <XAxis dataKey="name" tickLine={false} axisLine={false} />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />

                <Tooltip formatter={(value) => money(Number(value))} />

                <Legend />

                <Bar dataKey="Income" fill="#9fb79b" radius={[8, 8, 0, 0]} />

                <Bar dataKey="Expenses" fill="#c8bfdc" radius={[8, 8, 0, 0]} />

                <Bar dataKey="Savings" fill="#b7cad5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="budget-card">
          <p className="therapy-eyebrow">Spending</p>

          <h2 className="mt-2 text-xl font-semibold">Expenses by category</h2>

          <div className="mt-5 h-72">
            {spendingByCategory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={spendingByCategory}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                  >
                    {spendingByCategory.map((_, index) => (
                      <Cell
                        key={index}
                        fill={categoryColours[index % categoryColours.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip formatter={(value) => money(Number(value))} />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="budget-empty">
                Add an expense to see your spending chart.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TRANSACTIONS */}

      <section className="budget-card mt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="therapy-eyebrow">Activity</p>

            <h2 className="mt-2 text-xl font-semibold">Transactions</h2>
          </div>

          <span className="text-sm opacity-40">
            {transactions.length} total
          </span>
        </div>

        <div className="mt-5 space-y-2">
          {transactions.length === 0 ? (
            <div className="budget-empty">No transactions yet.</div>
          ) : (
            transactions.map((transaction) => (
              <div key={transaction.id} className="budget-transaction">
                <div className="budget-transaction-icon">
                  {transaction.type === "income"
                    ? "↑"
                    : transaction.type === "savings"
                      ? "◇"
                      : "↓"}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{transaction.name}</p>

                  <p className="text-xs opacity-45">{transaction.category}</p>
                </div>

                <strong
                  className={
                    transaction.type === "income"
                      ? "text-success"
                      : transaction.type === "expense"
                        ? "text-error"
                        : "text-info"
                  }
                >
                  {transaction.type === "expense" ? "-" : "+"}
                  {money(transaction.amount)}
                </strong>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm btn-circle"
                  onClick={() => deleteTransaction(transaction.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

type SummaryCardProps = {
  label: string;
  value: number;

  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
  }>;
};

function SummaryCard({ label, value, icon: Icon }: SummaryCardProps) {
  return (
    <div className="budget-summary-card">
      <div className="budget-summary-icon">
        <Icon size={20} strokeWidth={1.8} />
      </div>

      <p className="mt-5 text-xs font-semibold uppercase tracking-wider opacity-40">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold">{money(value)}</p>
    </div>
  );
}
