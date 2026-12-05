import { NavLink } from "react-router-dom"
import useAuth from "../hooks/useAuth.jsx"
import Marca from "./Marca.jsx"

export default function Header() {
    const { auth, cerrarSesion } = useAuth()
    return <header className="masthead internal">
        <Marca to="/admin" />
        <nav aria-label="Panel veterinario">
            <NavLink end to="/admin">Pacientes</NavLink>
            <NavLink to="/admin/perfil">Perfil</NavLink>
            <span className="user-name">{auth.nombre}</span>
            <button className="outline-link" onClick={cerrarSesion}>Cerrar sesión</button>
        </nav>
    </header>
}
