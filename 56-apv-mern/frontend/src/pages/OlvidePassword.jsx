import { Link } from "react-router-dom"
import Campo from "../components/Campo.jsx"
import Alerta from "../components/Alerta.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import clienteAxios from "../config/axios.jsx"

export default function OlvidePassword() {
    const { pendiente, alerta, ejecutar } = useSolicitud()
    function enviar(evento) {
        evento.preventDefault()
        const email = new FormData(evento.currentTarget).get("email").trim()
        ejecutar(async () => {
            const { data } = await clienteAxios.post("/veterinarios/olvide-password", { email })
            return data.msj
        })
    }
    return <>
        <p className="kicker">Acceso a tu cuenta</p><h1>Recuperar contraseña</h1>
        <p className="intro">Escribe tu correo de registro para solicitar un enlace de recuperación.</p>
        <form onSubmit={enviar}>
            <Campo etiqueta="Correo electrónico" name="email" type="email" autoComplete="email" placeholder="nombre@clinica.com" required />
            <Alerta alert={alerta} />
            <button className="primary" disabled={pendiente}>{pendiente ? "Enviando…" : "Enviar instrucciones"} <span aria-hidden="true">→</span></button>
        </form>
        <p className="form-footer"><Link to="/">← Volver al inicio de sesión</Link></p>
    </>
}
