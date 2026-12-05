import { useState } from "react"

export default function useSolicitud() {
    const [pendiente, setPendiente] = useState(false)
    const [alerta, setAlerta] = useState({})
    async function ejecutar(accion) {
        if (pendiente) return
        setPendiente(true)
        setAlerta({})
        try {
            const mensaje = await accion()
            if (mensaje) setAlerta({ msg: mensaje })
        } catch (error) {
            setAlerta({ error: true, msg: error.response?.data?.error || (error.isAxiosError ? "No se pudo completar la solicitud. Revisa tu conexión e inténtalo de nuevo." : error.message) || "No se pudo completar la solicitud." })
        } finally {
            setPendiente(false)
        }
    }
    return { pendiente, alerta, ejecutar }
}
