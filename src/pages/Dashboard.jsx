import Sidebar from "../components/Sidebar"
import "../CSS/dashboard.css"
import Card from "../components/Card"
import PieChart from "../components/PieChart"
import BarChart from "../components/BarChart"

export default function Dashboard() {
  return (
    <div className="layout">
  <Sidebar />

  <div className="content">

    {/* HEADER */}
   

    

    {/* CARDS */}
    <div className="cards">
      <Card title="Temperatura" value="24°C" />
      <Card title="Alertas" value="2" />
      <Card title="Lotes" value="128" />
    </div>

    {/* GRÁFICO BARRAS */}
    <div className="chart">
      <h3>Qualidade dos Lotes</h3>
      <BarChart />
    </div>

    {/* PARTE DE BAIXO */}
    <div className="bottom">

      <div className="chart">
        <h3>Status Geral</h3>
        <PieChart />
      </div>

      <div className="alerts">
        <h3>Alertas</h3>
        <p className="critico">🚨 Temperatura acima do limite</p>
        <p className="medio">⚠️ Umidade elevada</p>
      </div>

    </div>

  </div>
</div>
  )
}