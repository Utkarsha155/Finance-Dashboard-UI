import { useEffect, useState } from "react"
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler } from "chart.js"
import { Line } from "react-chartjs-2"

ChartJS.register( LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler )

const BalanceChart = ({ transactions }) => {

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

  const monthlyData = {}

  const gridColors = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
  const textColors = isDark ? "#e5e7eb" : "#374151"

  transactions.forEach(t => {
    const month = new Date(t.date).toLocaleString("default", { month: "short" })
    if (!monthlyData[month]) monthlyData[month] = 0
    monthlyData[month] += t.type === "income" ? t.amount : -t.amount
  })

  const data = {
    labels: Object.keys(monthlyData),
    datasets: [{ label: "Balance Trend", data: Object.values(monthlyData), borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.2)", tension: 0.4, fill: true}]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: textColors
        }
      }
    },
    scales: {
      x: {
        grid: { color: gridColors },
        ticks: { color: textColors },
        title: { display: true, text: "Months", color: textColors }
      },
      y: {
        grid: { color: gridColors},
        ticks: { color: textColors },
        title: {display: true, text: "Balance (₹)", color: textColors}
      }
    }
  }
  return <Line data={data} options={options} />
}

export default BalanceChart