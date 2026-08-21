import React from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Mar", income: 3200, expenses: 2450 },
  { month: "Apr", income: 3200, expenses: 2600 },
  { month: "May", income: 3400, expenses: 2350 },
  { month: "Jun", income: 3200, expenses: 2500 },
  { month: "Jul", income: 3500, expenses: 2400 },
  { month: "Aug", income: 3200, expenses: 2250 },
];

const categoryData = [
  { name: "Housing", value: 950 },
  { name: "Food", value: 420 },
  { name: "Transport", value: 280 },
  { name: "Shopping", value: 240 },
  { name: "Bills", value: 210 },
  { name: "Other", value: 150 },
];

const savingsData = [
  { month: "Mar", savings: 750 },
  { month: "Apr", savings: 1350 },
  { month: "May", savings: 2400 },
  { month: "Jun", savings: 3100 },
  { month: "Jul", savings: 4200 },
  { month: "Aug", savings: 5150 },
];

const pieColors = [
  "#9fb79b",
  "#c8bfdc",
  "#b7cad5",
  "#e8cfab",
  "#d8b0b5",
  "#b8d8bc",
];

function money(value: number) {
  return `$${value.toLocaleString("en-AU")}`;
}

export default function FinanceCharts() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {/* INCOME VS EXPENSES */}

      <section className="budget-card">
        <div className="mb-6">
          <p className="therapy-eyebrow">Cash flow</p>

          <h2 className="mt-1 text-xl font-semibold">Income vs expenses</h2>

          <p className="mt-1 text-sm opacity-50">
            See how much is coming in and going out.
          </p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                opacity={0.2}
              />

              <XAxis dataKey="month" tickLine={false} axisLine={false} />

              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />

              <Tooltip formatter={(value) => money(Number(value))} />

              <Legend />

              <Bar
                dataKey="income"
                name="Income"
                fill="#9fb79b"
                radius={[8, 8, 0, 0]}
              />

              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#c8bfdc"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* SPENDING CATEGORIES */}

      <section className="budget-card">
        <div className="mb-6">
          <p className="therapy-eyebrow">Spending</p>

          <h2 className="mt-1 text-xl font-semibold">Where your money goes</h2>

          <p className="mt-1 text-sm opacity-50">
            Your spending grouped by category.
          </p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
              >
                {categoryData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>

              <Tooltip formatter={(value) => money(Number(value))} />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* SAVINGS */}

      <section className="budget-card xl:col-span-2">
        <div className="mb-6">
          <p className="therapy-eyebrow">Progress</p>

          <h2 className="mt-1 text-xl font-semibold">Savings growth</h2>

          <p className="mt-1 text-sm opacity-50">
            Watch your savings build over time.
          </p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={savingsData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                opacity={0.2}
              />

              <XAxis dataKey="month" tickLine={false} axisLine={false} />

              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />

              <Tooltip formatter={(value) => money(Number(value))} />

              <Line
                type="monotone"
                dataKey="savings"
                name="Savings"
                stroke="#9fb79b"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: "#fffdfa",
                  stroke: "#9fb79b",
                  strokeWidth: 3,
                }}
                activeDot={{
                  r: 7,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

