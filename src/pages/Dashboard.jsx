import { FaWallet } from "react-icons/fa"
import { MdTrendingDown, MdTrendingUp } from "react-icons/md"
import { transactions } from "../data/transactions"
import { useNavigate } from "react-router-dom"
import BalanceChart from "../Components/BalanceChart"
import CategoryChart from "../Components/CategoryChart"
import IncomeExpenseChart from "../Components/IncomeExpenseChart"

const Dashboard = () => {

  const totalIncome = transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0)
  const balance = totalIncome - totalExpenses
  const navigate = useNavigate()

  return (
    <div className="min-h-screen grid-bg p-4">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl sm:text-2xl font-semibold">
            Welcome to your Finance Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your income, expenses and financial insights in one place.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground">Total Balance</p>
              <h2 className="text-xl font-bold">₹{balance}</h2>
            </div>
            <FaWallet className="text-2xl text-primary" />
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground">Total Income</p>
              <h2 className="text-xl font-bold text-green-500">₹{totalIncome}</h2>
            </div>
            <MdTrendingUp className="text-2xl text-green-500" />
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground">Total Expenses</p>
              <h2 className="text-xl font-bold text-red-500">₹{totalExpenses}</h2>
            </div>
            <MdTrendingDown className="text-2xl text-red-500" />
          </div>

          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Quick Summary</p>
            <p className="text-sm font-medium text-primary">
              {totalExpenses > totalIncome ? "⚠️ You're overspending" : "✅ Spending is under control"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="bg-card border border-border rounded-xl p-4 flex flex-col md:col-span-2">
            <h2 className="text-sm font-semibold mb-1">Balance Trend</h2>
            <p className="text-xs text-muted-foreground mb-3">
              Monthly balance overview
            </p>
            <div className="relative w-full h-[250px] sm:h-[300px]">
              <BalanceChart transactions={transactions} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex flex-col">
            <h2 className="text-sm font-semibold mb-1">Spending</h2>
            <p className="text-xs text-muted-foreground mb-3">
              Category breakdown
            </p>
            <div className="relative w-full h-[250px] sm:h-[300px]">
              <CategoryChart transactions={transactions} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex flex-col">
            <h2 className="text-sm font-semibold mb-1">Income vs Expense</h2>
            <p className="text-xs text-muted-foreground mb-3">
              Monthly comparison
            </p>
            <div className="relative w-full h-[250px] sm:h-[300px]">
              <IncomeExpenseChart transactions={transactions} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 md:col-span-2 hover:shadow-lg transition">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-semibold">Recent Transactions</p>
              <button onClick={() => navigate("/transactions")} className="text-xs text-primary hover:underline">View All →</button>
            </div>
            <div className="space-y-2 text-sm">
              {transactions.slice(0, 6).map(t => (
                <div key={t.id} className="flex justify-between border-b pb-2">
                  <div>
                    <p>{t.category}</p>
                    <p className="text-xs text-muted-foreground">{t.date}</p>
                  </div>
                  <span className={t.type === "income" ? "text-green-500" : "text-red-500"}>
                    {t.type === "income" ? "+" : "-"}₹{t.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard