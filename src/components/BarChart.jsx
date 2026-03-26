import { Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js"
import { useEffect, useState } from "react"

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

export default function BarChart() {
  const [values, setValues] = useState([80, 15, 5])
  const [time, setTime] = useState("")

  useEffect(() => {
    const interval = setInterval(() => {
      const ok = Math.floor(Math.random() * 100)
      const alerta = Math.floor(Math.random() * (100 - ok))
      const critico = 100 - ok - alerta

      setValues([ok, alerta, critico])

      const agora = new Date().toLocaleTimeString()
      setTime(agora)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const data = {
    labels: ["OK", "Alerta", "Crítico"],
    datasets: [
      {
        data: values,
        backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
        borderRadius: 8,
      },
    ],
  }

  const options = {
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        ticks: {
          callback: (value) => value + "%",
        },
      },
    },
  }

  return (
    <div>
      <Bar data={data} options={options} />

      <p style={{ marginTop: "10px", fontSize: "12px", color: "#9ca3af" }}>
        Última atualização: {time}
      </p>
    </div>
  )
}