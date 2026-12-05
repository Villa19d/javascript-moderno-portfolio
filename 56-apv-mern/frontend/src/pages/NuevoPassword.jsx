import { Link, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import Campo from "../components/Campo.jsx"
import Alerta from "../components/Alerta.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import clienteAxios from "../config/axios.jsx"

export default function NuevoPassword() {
    const { token } = useParams()
    const url = "/veterinarios/olvide-password/" + encodeURIComponent(token)
    const [verificado, setVerificado] = useState("")
    const [fallo, setFallo] = useState("")
    const { pendiente, alerta, ejecutar } = useSolicitud()
    useEffect(() => {
        let activo = true
        clienteAxios.get(url).then(() => { if (activo) setVerificado(url) })
            .catch(() => { if (activo) setFallo(url) })
        return () => { activo = false }
    }, [url])
    function enviar(evento) {
        evento.preventDefault()
        const password = new FormData(evento.currentTarget).get("password")
        ejecutar(async () => (await clienteAxios.post(url, { password })).data.msj)
    }
    return <>
        <p className="kicker">Recuperación de acceso</p><h1>Nueva contraseña</h1>
        {fallo === url ? <p className="intro">No se pudo validar el enlace. <Link to="/olvide-password">Solicita otro enlace.</Link></p> :
            verificado !== url ? <p role="status">Verificando enlace…</p> :
            !(alerta.msg && !alerta.error) && <form onSubmit={enviar}>
                <Campo etiqueta="Nueva contraseña" name="password" type="password" minLength={6} autoComplete="new-password" placeholder="Mínimo 6 caracteres" required />
                <button className="primary" disabled={pendiente}>Guardar contraseña</button>
            </form>}
        <Alerta alert={alerta} /><p className="form-footer"><Link to="/">Volver al inicio de sesión</Link></p>
    </>
}
