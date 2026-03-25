import "../CSS/alert.css"

export default function AlertItem({ alerta }) {
  return (
    <div className={`alert ${alerta.nivel}`}>
      🚨 {alerta.tipo}
    </div>
  )
}