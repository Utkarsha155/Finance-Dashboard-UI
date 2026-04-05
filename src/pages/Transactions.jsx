import { useState, useEffect } from "react"
import { transactions as data } from "../data/transactions"

const Transactions = () => {

  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState("latest")
  const [view, setView] = useState(() => {
    return localStorage.getItem("viewMode") || "table"
  })
  useEffect(() => {
    localStorage.setItem("viewMode", view)
  }, [view])

  let filtered = data.filter(t => t.category.toLowerCase().includes(search.toLowerCase()))

  if (filter !== "all") {
    filtered = filtered.filter(t => t.type === filter)
  }

  if (sort === "latest") {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
  } else if (sort === "amount") {
    filtered.sort((a, b) => b.amount - a.amount)
  }

  const exportToCSV = () => {
    const headers = ["Date", "Category", "Type", "Amount"]
    const rows = filtered.map(t => [
      new Date(t.date).toLocaleDateString(),
      t.category,
      t.type,
      t.amount
    ])
    let csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n")
    const link = document.createElement("a")
    link.href = encodeURI(csvContent)
    link.download = "transactions.csv"
    link.click()
  }
  const exportToJSON = () => {
    const json = JSON.stringify(filtered, null, 2)
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "transactions.json"
    link.click()
  }

  return (
    <div className="min-h-screen grid-bg px-4 py-5 overflow-x-hidden">
      <div className="max-w-6xl mx-auto bg-card border border-border rounded-xl p-5 shadow-md">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input type="text" placeholder="Search category..." className="bg-card text-foreground border border-border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary w-full sm:w-[250px]" value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="flex gap-2 flex-wrap">
              <div className="flex border border-border rounded-md overflow-hidden">
                <button onClick={() => setView("table")} className={`text-xs px-3 py-2 transition ${view === "table" ? "bg-primary text-white" : "hover:bg-muted"}`}>Table</button>
                <button onClick={() => setView("grid")} className={`text-xs px-3 py-2 transition ${view === "grid" ? "bg-primary text-white" : "hover:bg-muted"}`}>Grid</button>
              </div>
              <button onClick={exportToCSV} className="text-xs px-3 py-2 border border-border rounded-md hover:bg-muted transition">CSV</button>
              <button onClick={exportToJSON} className="text-xs px-3 py-2 border border-border rounded-md hover:bg-muted transition">JSON </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <select className="bg-card text-foreground border border-border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select className="bg-card text-foreground border border-border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary" value={sort} onChange={(e) => setSort(e.target.value)} >
              <option value="latest">Latest</option>
              <option value="amount">Amount</option>
            </select>
          </div>
        </div>

        {view === "table" ? (
          <div className="overflow-x-auto w-full transition-all duration-300">
            <table className="min-w-[600px] w-full text-sm">
              <thead>
                <tr className="text-left border-b border-border text-muted-foreground">
                  <th className="py-2">Date</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th className="text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length > 0 ? (
                  filtered.map(t => (
                    <tr key={t.id} className="border-b border-border hover:bg-muted/30 transition">
                      <td className="py-2">{new Date(t.date).toLocaleDateString()}</td>
                      <td>{t.category}</td>
                      <td>
                        <span className={`px-2 py-1 rounded text-xs ${t.type === "income" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>{t.type}</span>
                      </td>
                      <td className={`text-right font-semibold ${t.type === "income" ? "text-green-500" : "text-red-500"}`}> {t.type === "income" ? "+" : "-"}₹{t.amount} </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-6 text-muted-foreground">
                      No transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-300">
            {filtered.length > 0 ? (
              filtered.map(t => (
                <div key={t.id} className="bg-card border border-border rounded-xl p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{new Date(t.date).toLocaleDateString()}</span>
                    <span className={`font-semibold ${t.type === "income" ? "text-green-500" : "text-red-500"}`}>
                      {t.type === "income" ? "+" : "-"}₹{t.amount}
                    </span>
                  </div>
                  <h3 className="font-medium text-lg">{t.category}</h3>
                  <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${t.type === "income" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                    {t.type}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">No transactions found</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Transactions