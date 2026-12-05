import { Link, Outlet, useLocation } from "react-router-dom"
import Marca from "../components/Marca.jsx"

export default function AuthLayout() {
    const registro = useLocation().pathname === "/registrar"
    return <div className="public-shell">
        <header className="masthead">
            <Marca />
            <Link className="outline-link" to={registro ? "/" : "/registrar"}>{registro ? "Iniciar sesión" : "Crear cuenta"} <span aria-hidden="true">↗</span></Link>
        </header>
        <main className="auth-grid">
            <aside className="clinic-photo" aria-label="Administración veterinaria">
                <div className="photo-caption">
                    <p className="kicker">Administración clínica</p>
                    <h2>Gestión de<br/>pacientes <em>veterinarios.</em></h2>
                </div>
            </aside>
            <section className="auth-content"><div className="auth-form"><Outlet /></div></section>
        </main>
    </div>
}
