import { useEffect, useState } from "react"
import { Chart as C, ArcElement, Tooltip, Legend} from "chart.js"
import { Pie } from "react-chartjs-2"

C.register(ArcElement, Tooltip, Legend)

const CategoryChart = ({ transactions }) => {

  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  )

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"))
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  const categoryData = {}

  const textColor = isDark
    ? "#e5e7eb"
    : "#111827"

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryData[t.category] = (categoryData[t.category] || 0) + t.amount
    }
  })

  const data = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData),
        backgroundColor: [ "#10b981", "#ef4444", "#3b82f6", "#f59e0b","#8b5cf6"],
        hoverOffset: 8
      }
    ]
  }

  const options = {
    maintainAspectRatio: false,
    plugins: {
      tooltip: { titleColor: textColor, bodyColor: textColor },
      legend: {
        labels: { color: textColor, padding: 12, font: { size: 12, weight: "500"}}
      }
    }
  }
  return <Pie data={data} options={options} />
}

export default CategoryChart