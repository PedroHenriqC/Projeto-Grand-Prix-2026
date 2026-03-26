import { Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"
import { useEffect, useState } from "react"

ChartJS.register(ArcElement, Tooltip, Legend)


export default function PieChart() {
  const [dataValues, setDataValues] = useState([80, 15, 5])

  useEffect(() => {
    const interval = setInterval(() => {
      const ok = Math.floor(Math.random() * 100)
      const alerta = Math.floor(Math.random() * (100 - ok))
      const critico = 100 - ok - alerta

      setDataValues([ok, alerta, critico])
    }, 2000) // muda a cada 2s

    return () => clearInterval(interval)
  }, [])

  const data = {
    labels: ["OK", "Alerta", "Crítico"],
    datasets: [
      {
        data: dataValues,
        backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  return <Pie data={data} />
}