import { transactions } from "../data/transactions"

const Insights = () => {

  const incomeTx = transactions.filter(t => t.type === "income")
  const expenseTx = transactions.filter(t => t.type === "expense")
  const totalIncome = incomeTx.reduce((a, t) => a + t.amount, 0)
  const totalExpense = expenseTx.reduce((a, t) => a + t.amount, 0)
  const savings = totalIncome - totalExpense
  const savingsRate = ((savings / totalIncome) * 100).toFixed(1)
  const avgExpense = (totalExpense / expenseTx.length).toFixed(0)
  const categoryData = {}
  expenseTx.forEach(t => {
    categoryData[t.category] =
      (categoryData[t.category] || 0) + t.amount
  })

  const sortedCategories = Object.entries(categoryData).sort((a, b) => b[1] - a[1])
  const highestCategory = sortedCategories[0]
  const top3 = sortedCategories.slice(0, 3)
  const monthly = {}
  transactions.forEach(t => {
    const month = new Date(t.date).toLocaleString("default", { month: "short" })
    if (!monthly[month]) monthly[month] = { income: 0, expense: 0 }
    if (t.type === "income") monthly[month].income += t.amount
    else monthly[month].expense += t.amount
  })

  const months = Object.keys(monthly)

  const mostActive = Object.entries(monthly).sort(
    (a, b) =>
      (b[1].income + b[1].expense) - (a[1].income + a[1].expense)
  )[0]
  let growth = 0
  if (months.length >= 2) {
    const last = monthly[months[months.length - 1]]
    const prev = monthly[months[months.length - 2]]
    const lastNet = last.income - last.expense
    const prevNet = prev.income - prev.expense
    growth = (((lastNet - prevNet) / prevNet) * 100).toFixed(1)
  }
  const ratio = (totalIncome / totalExpense).toFixed(2)

  return (
    <div className="min-h-screen grid-bg p-5">
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Insights</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <p className="text-sm text-muted-foreground">Income</p>
            <h2 className="text-xl font-bold text-green-500">₹{totalIncome}</h2>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <p className="text-sm text-muted-foreground">Expenses</p>
            <h2 className="text-xl font-bold text-red-500">₹{totalExpense}</h2>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <p className="text-sm text-muted-foreground">Savings</p>
            <h2 className="text-xl font-bold text-primary">₹{savings}</h2>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <p className="text-sm text-muted-foreground">Savings %</p>
            <h2 className="text-xl font-bold">{savingsRate}%</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Highest Spending Category
            </p>
            <h2 className="font-semibold">
              {highestCategory?.[0]} (₹{highestCategory?.[1]})
            </h2>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Average Expense
            </p>
            <h2 className="font-semibold">₹{avgExpense}</h2>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Most Active Month
            </p>
            <h2 className="font-semibold">
              {mostActive?.[0]}
            </h2>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Income / Expense Ratio
            </p>
            <h2 className="font-semibold">{ratio}</h2>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Monthly Growth
            </p>
            <h2 className={`font-semibold ${growth >= 0 ? "text-green-500" : "text-red-500"}`}>
              {growth}%
            </h2>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Top Categories
            </p>
            <ul className="text-sm space-y-1">
              {top3.map(([cat, amt]) => (
                <li key={cat}>
                  {cat} — ₹{amt}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-sm text-muted-foreground mb-2">
            Smart Insight
          </p>
          <p className="text-sm font-medium">
            {totalExpense > totalIncome ? "⚠️ You're overspending. Try reducing discretionary expenses." : savingsRate < 20 ? "⚠️ Savings rate is low. Optimize spending habits." : "✅ Excellent financial management. Keep it up!"}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Insights