import { Link } from "react-router-dom"

export default function Marca({ to = "/" }) {
    return <Link to={to} className="marca" aria-label="APV · Inicio">
        <img src="/favicon.svg" width="40" height="40" alt="" />
        <strong>APV</strong><span>Gestión veterinaria</span>
    </Link>
}
