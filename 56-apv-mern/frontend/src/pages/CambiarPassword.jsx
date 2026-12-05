import { Link } from "react-router-dom"
import Campo from "../components/Campo.jsx"
import Alerta from "../components/Alerta.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import clienteAxios from "../config/axios.jsx"

export default function CambiarPassword() {
    const { pendiente, alerta, ejecutar } = useSolicitud()
    function enviar(evento) {
        evento.preventDefault()
        const form = evento.currentTarget
        const datos = Object.fromEntries(new FormData(form))
        ejecutar(async () => {
            await clienteAxios.put("/veterinarios/cambiar-password", datos, {
                headers: { Authorization: "Bearer " + localStorage.getItem("token") }
            })
            form.reset()
            return "Contraseña actualizada."
        })
    }
    return <div className="account">
        <p className="kicker">Cuenta profesional</p><h1>Cambiar contraseña</h1>
        <div className="panel"><form onSubmit={enviar}>
            <Campo etiqueta="Contraseña actual" name="passwordActual" type="password" autoComplete="current-password" required />
            <Campo etiqueta="Nueva contraseña" name="nuevoPassword" type="password" autoComplete="new-password" minLength={6} required />
            <Alerta alert={alerta} /><button className="primary" disabled={pendiente}>Actualizar contraseña</button>
        </form><p className="form-footer"><Link to="/admin/perfil">← Volver al perfil</Link></p></div>
    </div>
}
