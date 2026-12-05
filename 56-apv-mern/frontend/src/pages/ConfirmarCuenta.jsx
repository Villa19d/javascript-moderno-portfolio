import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import clienteAxios from "../config/axios.jsx"
import Alerta from "../components/Alerta.jsx"

export default function ConfirmarCuenta() {
    const { token } = useParams()
    const [alerta, setAlerta] = useState({})
    const solicitud = useRef(null)
    useEffect(() => {
        let activo = true
        if (solicitud.current?.token !== token) {
            solicitud.current = { token, respuesta: clienteAxios.get("/veterinarios/confirmar/" + encodeURIComponent(token)) }
        }
        solicitud.current.respuesta.then(({ data }) => { if (activo) setAlerta({ msg: data.msj }) })
            .catch(error => { if (activo) setAlerta({ error: true, msg: error.response?.data?.error || "No se pudo confirmar la cuenta." }) })
        return () => { activo = false }
    }, [token])
    return <>
        <p className="kicker">Registro profesional</p><h1>Confirmar cuenta</h1>
        {alerta.msg ? <Alerta alert={alerta} /> : <p role="status">Verificando tu enlace…</p>}
        {alerta.error && <Link to="/olvide-password">Solicitar un nuevo enlace</Link>}
        <p className="form-footer"><Link to="/">Ir al inicio de sesión</Link></p>
    </>
}
