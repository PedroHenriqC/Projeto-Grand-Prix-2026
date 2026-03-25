import { useEffect, useState } from "react"
import Card from "../components/Card"
import "../CSS/dashboard.css"
import AlertItem from "../components/AlertItem"

export default function Dashboard() {
  const [temperatura, setTemperatura] = useState(25)
  const [alertas, setAlertas] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      setTemperatura((prev) => {
        const nova = prev + (Math.random() * 2 - 1)

        if (nova > 28) {
          setAlertas((old) => [
            {
              id: Date.now(),
              tipo: "Temperatura acima do limite",
              nivel: "critico",
            },
            ...old,
          ])
        }

        return nova
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">FoodSafe 360</h1>
        <div className="text-sm bg-gray-800 px-4 py-2 rounded-xl">
          👤 Admin
        </div>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card
          title="Temperatura"
          value={`${temperatura.toFixed(1)}°C`}
          color="bg-blue-600"
        />
        <Card
          title="Alertas"
          value={alertas.length}
          color="bg-red-600"
        />
        <Card
          title="Lotes"
          value="128"
          color="bg-green-600"
        />
      </div>

      {/* ALERTAS */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
        <h2 className="text-xl mb-4">🚨 Alertas em tempo real</h2>

        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {alertas.length === 0 && (
            <p className="text-gray-400">Nenhum alerta no momento</p>
          )}

          {alertas.map((a) => (
            <AlertItem key={a.id} alerta={a} />
          ))}
        </div>
      </div>
    </div>
  )
}