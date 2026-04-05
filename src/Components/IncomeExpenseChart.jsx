import {useEffect, useState} from "react"
import {Chart as C, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js"
import {Bar} from "react-chartjs-2"

C.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

const IncomeExpenseChart = ({transactions}) => {

  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  )

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"))
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    })
    return () => observer.disconnect()
  }, [])

  const monthly = {}

  const gridColor = isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"
  const textColor = isDark ? "#e5e7eb" : "#111827"

  transactions.forEach(t => {
    const month = new Date(t.date).toLocaleString("default", { month: "short" })
    if (!monthly[month]) {
      monthly[month] = { income: 0, expense: 0 }
    }

    if (t.type === "income") monthly[month].income += t.amount
    else monthly[month].expense += t.amount
  })

  const data = {
    labels: Object.keys(monthly),
    datasets: [
      {
        label: "Income",
        data: Object.values(monthly).map(m => m.income),
        backgroundColor: "#10b981"
      },
      {
        label: "Expense",
        data: Object.values(monthly).map(m => m.expense),
        backgroundColor: "#ef4444"
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: { titleColor: textColor, bodyColor: textColor },
      legend: {
        labels: {color: textColor}
      }
    },
    scales: {
      x: {
        grid: {color: gridColor},
        ticks: {color: textColor},
        title: {display: true, text: "Months", color: textColor}
      },
      y: {
        grid: {color: gridColor},
        ticks: {color: textColor},
        title: {display: true, text: "Amount (₹)", color: textColor}
      }
    }
  }
  return <Bar data={data} options={options} />
}

export default IncomeExpenseChart