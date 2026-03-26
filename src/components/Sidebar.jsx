import "../CSS/sidebar.css"
import logo360 from "../assets/logo360.png"

export default function Sidebar() {
  return (
    <div className="sidebar">
      
      <div className="logo">
        <span className="brand">FoodSafe</span>

        <img src={logo360} alt="360 logo" />
      </div>

      <ul>
        <li className="active">Dashboard</li>
        <li>Lotes</li>
        <li>Alertas</li>
      </ul>
    </div>
  )
}