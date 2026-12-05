import { Outlet, Navigate } from "react-router-dom"
import useAuth from "../hooks/useAuth.jsx"
import Header from "../components/Header.jsx"
import Footer from "../components/Footer.jsx"

export default function RutaProtegida() {
    const { auth, cargando } = useAuth()
    if (cargando) return <main className="workspace" role="status">Cargando tu espacio…</main>
    if (!auth?._id) return <Navigate to="/" replace />
    return <><Header /><main className="workspace"><Outlet /></main><Footer /></>
}
