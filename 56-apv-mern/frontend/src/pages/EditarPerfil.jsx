import { Link } from "react-router-dom"
import Campo from "../components/Campo.jsx"
import Alerta from "../components/Alerta.jsx"
import useAuth from "../hooks/useAuth.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import clienteAxios from "../config/axios.jsx"

export default function EditarPerfil() {
    const { auth, setAuth } = useAuth()
    const { pendiente, alerta, ejecutar } = useSolicitud()
    function enviar(evento) {
        evento.preventDefault()
        const valores = Object.fromEntries(new FormData(evento.currentTarget))
        ejecutar(async () => {
            const { data } = await clienteAxios.put("/veterinarios/perfil", valores, {
                headers: { Authorization: "Bearer " + localStorage.getItem("token") }
            })
            setAuth(data.veterinario)
            return data.msj
        })
    }
    return <div className="account">
        <p className="kicker">Cuenta profesional</p><h1>Mi perfil</h1>
        <div className="panel"><h2>Datos de contacto</h2>
            <form onSubmit={enviar}>
                <Campo etiqueta="Nombre" name="nombre" defaultValue={auth.nombre} required />
                <Campo etiqueta="Correo electrónico" name="email" type="email" defaultValue={auth.email} required />
                <Campo etiqueta="Teléfono" name="telefono" type="tel" defaultValue={auth.telefono ?? ""} />
                <Campo etiqueta="Sitio web" name="web" defaultValue={auth.web ?? ""} />
                <Alerta alert={alerta} /><button className="primary" disabled={pendiente}>Guardar cambios</button>
            </form>
            <p className="form-footer"><Link to="/admin/cambiar-password">Cambiar mi contraseña →</Link></p>
        </div>
    </div>
}
