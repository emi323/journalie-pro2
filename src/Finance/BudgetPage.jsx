import { useMemo, useState } from "react";

const categories = [
  { name: "Housing", emoji: "🏡" },
  { name: "Groceries", emoji: "🥑" },
  { name: "Transport", emoji: "🚗" },
  { name: "Shopping", emoji: "🛍️" },
  { name: "Bills", emoji: "📄" },
  { name: "Fun", emoji: "☕" },
  { name: "Health", emoji: "🌿" },
  { name: "Other", emoji: "✨" },
];

function money(value) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(Number(value || 0));
}

export default function BudgetPage() {
  const [income, setIncome] = useState(3200);
  const [savingsGoal, setSavingsGoal] = useState(1000);

  const [expenses, setExpenses] = useState([
    {
      id: 1,
      name: "Rent",
      amount: 900,
      category: "Housing",
    },
    {
      id: 2,
      name: "Groceries",
      amount: 220,
      category: "Groceries",
    },
    {
      id: 3,
      name: "Phone",
      amount: 55,
      category: "Bills",
    },
    {
      id: 4,
      name: "Coffee",
      amount: 34,
      category: "Fun",
    },
  ]);

  const [newExpense, setNewExpense] = useState({
    name: "",
    amount: "",
    category: "Groceries",
  });

  const totalSpent = useMemo(() => {
    return expenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0
    );
  }, [expenses]);

  const remaining = income - totalSpent;

  const actualSavings = Math.max(remaining, 0);

  const savingsProgress = Math.min(
    savingsGoal > 0
      ? (actualSavings / savingsGoal) * 100
      : 0,
    100
  );

  const yearlyIncome = income * 12;

  const categoryTotals = useMemo(() => {
    return categories.map((category) => {
      const total = expenses
        .filter(
          (expense) =>
            expense.category === category.name
        )
        .reduce(
          (sum, expense) =>
            sum + Number(expense.amount),
          0
        );

      return {
        ...category,
        total,
      };
    });
  }, [expenses]);

  function addExpense(event) {
    event.preventDefault();

    if (
      !newExpense.name.trim() ||
      !newExpense.amount
    ) {
      return;
    }

    setExpenses((current) => [
      ...current,
      {
        id: Date.now(),
        name: newExpense.name.trim(),
        amount: Number(newExpense.amount),
        category: newExpense.category,
      },
    ]);

    setNewExpense({
      name: "",
      amount: "",
      category: "Groceries",
    });
  }

  function deleteExpense(id) {
    setExpenses((current) =>
      current.filter(
        (expense) => expense.id !== id
      )
    );
  }

  return (
    <main className="budget-page animate-fade-up">
      {/* Header */}
      <section className="mb-8">
        <p className="therapy-eyebrow">
          Money journal
        </p>

        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">
              My Budget
            </h1>

            <p className="mt-2 max-w-xl opacity-60">
              A gentle place to understand your
              spending, save intentionally and make
              money feel less overwhelming.
            </p>
          </div>

          <div className="badge badge-primary badge-lg">
            🌿 Monthly overview
          </div>
        </div>
      </section>

      {/* Top cards */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          emoji="💰"
          label="Monthly income"
          value={money(income)}
          detail={`${money(
            yearlyIncome
          )} potential yearly`}
        />

        <SummaryCard
          emoji="🧾"
          label="Spent"
          value={money(totalSpent)}
          detail="This month"
        />

        <SummaryCard
          emoji="🌱"
          label="Remaining"
          value={money(remaining)}
          detail={
            remaining >= 0
              ? "Available after expenses"
              : "Over your monthly income"
          }
        />

        <SummaryCard
          emoji="🏡"
          label="Savings goal"
          value={money(savingsGoal)}
          detail={`${Math.round(
            savingsProgress
          )}% reached`}
        />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        {/* LEFT */}
        <div className="space-y-6">
          {/* Monthly setup */}
          <div className="budget-card">
            <div className="mb-5">
              <p className="therapy-eyebrow">
                Plan
              </p>

              <h2 className="mt-1 text-xl font-semibold">
                Monthly money plan
              </h2>

              <p className="mt-1 text-sm opacity-55">
                Set the amount you expect to have
                available this month.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="form-control">
                <span className="label-text mb-2 text-sm font-semibold">
                  Monthly income
                </span>

                <label className="input input-bordered flex items-center gap-2">
                  <span className="opacity-40">
                    $
                  </span>

                  <input
                    type="number"
                    className="grow"
                    value={income}
                    onChange={(event) =>
                      setIncome(
                        Number(
                          event.target.value
                        )
                      )
                    }
                  />
                </label>
              </label>

              <label className="form-control">
                <span className="label-text mb-2 text-sm font-semibold">
                  Savings goal
                </span>

                <label className="input input-bordered flex items-center gap-2">
                  <span className="opacity-40">
                    $
                  </span>

                  <input
                    type="number"
                    className="grow"
                    value={savingsGoal}
                    onChange={(event) =>
                      setSavingsGoal(
                        Number(
                          event.target.value
                        )
                      )
                    }
                  />
                </label>
              </label>
            </div>

            <div className="mt-6 rounded-2xl bg-base-200 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">
                    Savings progress
                  </p>

                  <p className="mt-1 text-xs opacity-50">
                    {money(actualSavings)} of{" "}
                    {money(savingsGoal)}
                  </p>
                </div>

                <strong>
                  {Math.round(
                    savingsProgress
                  )}
                  %
                </strong>
              </div>

              <progress
                className="progress progress-primary mt-4 w-full"
                value={savingsProgress}
                max="100"
              />
            </div>
          </div>

          {/* Add expense */}
          <div className="budget-card">
            <p className="therapy-eyebrow">
              Spending
            </p>

            <h2 className="mt-1 text-xl font-semibold">
              Add an expense
            </h2>

            <form
              className="mt-5 grid gap-3 md:grid-cols-[1fr_150px_180px_auto]"
              onSubmit={addExpense}
            >
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="What did you buy?"
                value={newExpense.name}
                onChange={(event) =>
                  setNewExpense({
                    ...newExpense,
                    name: event.target.value,
                  })
                }
              />

              <input
                type="number"
                step="0.01"
                min="0"
                className="input input-bordered w-full"
                placeholder="$0.00"
                value={newExpense.amount}
                onChange={(event) =>
                  setNewExpense({
                    ...newExpense,
                    amount: event.target.value,
                  })
                }
              />

              <select
                className="select select-bordered w-full"
                value={newExpense.category}
                onChange={(event) =>
                  setNewExpense({
                    ...newExpense,
                    category:
                      event.target.value,
                  })
                }
              >
                {categories.map(
                  (category) => (
                    <option
                      key={category.name}
                    >
                      {category.name}
                    </option>
                  )
                )}
              </select>

              <button
                type="submit"
                className="btn btn-primary"
              >
                + Add
              </button>
            </form>
          </div>

          {/* Transactions */}
          <div className="budget-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="therapy-eyebrow">
                  Journal
                </p>

                <h2 className="mt-1 text-xl font-semibold">
                  Recent spending
                </h2>
              </div>

              <span className="badge badge-ghost">
                {expenses.length} entries
              </span>
            </div>

            <div className="mt-5 space-y-2">
              {expenses.length === 0 && (
                <div className="budget-empty">
                  <span className="text-3xl">
                    🌱
                  </span>

                  <p className="mt-2 font-semibold">
                    Nothing logged yet
                  </p>

                  <p className="mt-1 text-sm opacity-50">
                    Add your first expense above.
                  </p>
                </div>
              )}

              {expenses.map((expense) => {
                const category =
                  categories.find(
                    (item) =>
                      item.name ===
                      expense.category
                  );

                return (
                  <div
                    className="budget-transaction"
                    key={expense.id}
                  >
                    <div className="budget-transaction-icon">
                      {category?.emoji ||
                        "✨"}
                    </div>

                    <div className="min-w-0 grow">
                      <p className="truncate font-semibold">
                        {expense.name}
                      </p>

                      <p className="text-xs opacity-45">
                        {expense.category}
                      </p>
                    </div>

                    <strong className="whitespace-nowrap">
                      {money(expense.amount)}
                    </strong>

                    <button
                      className="btn btn-ghost btn-sm btn-circle opacity-40 hover:opacity-100"
                      onClick={() =>
                        deleteExpense(
                          expense.id
                        )
                      }
                      type="button"
                      aria-label={`Delete ${expense.name}`}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="budget-card">
            <p className="therapy-eyebrow">
              Categories
            </p>

            <h2 className="mt-1 text-xl font-semibold">
              Where my money went
            </h2>

            <div className="mt-5 space-y-4">
              {categoryTotals
                .filter(
                  (category) =>
                    category.total > 0
                )
                .map((category) => {
                  const percentage =
                    totalSpent > 0
                      ? (category.total /
                          totalSpent) *
                        100
                      : 0;

                  return (
                    <div
                      key={category.name}
                    >
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span>
                            {category.emoji}
                          </span>

                          <span className="text-sm font-medium">
                            {category.name}
                          </span>
                        </div>

                        <span className="text-sm font-semibold">
                          {money(
                            category.total
                          )}
                        </span>
                      </div>

                      <progress
                        className="progress progress-secondary w-full"
                        value={percentage}
                        max="100"
                      />
                    </div>
                  );
                })}
            </div>
          </div>

          <div className="budget-card budget-reflection">
            <div className="text-4xl">
              ☕
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              Money reflection
            </h2>

            <p className="mt-2 text-sm leading-6 opacity-60">
              Spending is information, not a
              character judgement. Notice the
              pattern before deciding what you
              would like to change.
            </p>

            <textarea
              className="textarea textarea-bordered mt-5 min-h-32 w-full"
              placeholder="What did I notice about my spending this month?"
            />
          </div>

          <div className="budget-card">
            <p className="therapy-eyebrow">
              Snapshot
            </p>

            <div className="mt-4 space-y-3">
              <BudgetLine
                label="Income"
                value={money(income)}
              />

              <BudgetLine
                label="Expenses"
                value={`− ${money(
                  totalSpent
                )}`}
              />

              <div className="divider my-1" />

              <BudgetLine
                label="Left over"
                value={money(remaining)}
                strong
              />

              <BudgetLine
                label="Potential yearly income"
                value={money(
                  yearlyIncome
                )}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function SummaryCard({
  emoji,
  label,
  value,
  detail,
}) {
  return (
    <article className="budget-summary-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider opacity-40">
            {label}
          </p>

          <p className="mt-3 text-2xl font-semibold tracking-tight">
            {value}
          </p>

          <p className="mt-1 text-xs opacity-45">
            {detail}
          </p>
        </div>

        <div className="budget-summary-icon">
          {emoji}
        </div>
      </div>
    </article>
  );
}

function BudgetLine({
  label,
  value,
  strong = false,
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm opacity-55">
        {label}
      </span>

      <span
        className={
          strong
            ? "font-bold"
            : "font-medium"
        }
      >
        {value}
      </span>
    </div>
  );
}