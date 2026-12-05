import { Link, useNavigate } from "react-router-dom"
import Campo from "../components/Campo.jsx"
import Alerta from "../components/Alerta.jsx"
import useAuth from "../hooks/useAuth.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import clienteAxios from "../config/axios.jsx"

export default function Login() {
    const navigate = useNavigate()
    const { autenticarUsuario } = useAuth()
    const { pendiente, alerta, ejecutar } = useSolicitud()
    function enviar(evento) {
        evento.preventDefault()
        const datos = Object.fromEntries(new FormData(evento.currentTarget))
        ejecutar(async () => {
            const { data } = await clienteAxios.post("/veterinarios/login", datos)
            localStorage.setItem("token", data.token)
            await autenticarUsuario()
            navigate("/admin")
        })
    }
    return <>
        <p className="kicker">Portal veterinario</p>
        <h1>Iniciar sesión</h1>
        <p className="intro">Accede al expediente de tus pacientes y da seguimiento a sus consultas.</p>
        <form onSubmit={enviar}>
            <Campo etiqueta="Correo electrónico" name="email" type="email" autoComplete="username" placeholder="nombre@clinica.com" required />
            <Campo etiqueta="Contraseña" name="password" type="password" autoComplete="current-password" placeholder="Tu contraseña" required />
            <Link className="recovery" to="/olvide-password">¿Olvidaste tu contraseña?</Link>
            <Alerta alert={alerta} />
            <button className="primary" disabled={pendiente}>{pendiente ? "Ingresando…" : "Iniciar sesión"} <span aria-hidden="true">→</span></button>
        </form>
        <p className="form-footer">¿Aún no tienes cuenta? <Link to="/registrar">Regístrate</Link></p>
    </>
}
