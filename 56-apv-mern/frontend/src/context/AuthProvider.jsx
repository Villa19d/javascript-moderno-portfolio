import { createContext, useState, useEffect } from "react"
import clienteAxios from "../config/axios.jsx"

const AuthContext = createContext()

async function cargarPerfil(token) {
    try {
        const { data } = await clienteAxios.get("/veterinarios/perfil", { headers: { Authorization: "Bearer " + token } })
        return data.veterinario
    } catch (error) {
        if (error.response?.status === 401 && localStorage.getItem("token") === token) localStorage.removeItem("token")
        throw error
    }
}

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState({})
    const [cargando, setCargando] = useState(() => Boolean(localStorage.getItem("token")))

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) return
        let activo = true
        cargarPerfil(token).then(perfil => {
            if (activo && localStorage.getItem("token") === token) setAuth(perfil)
        }).catch(() => {}).finally(() => { if (activo) setCargando(false) })
        return () => { activo = false }
    }, [])

    async function autenticarUsuario() {
        setAuth(await cargarPerfil(localStorage.getItem("token")))
    }
    function cerrarSesion() {
        localStorage.removeItem("token")
        setAuth({})
    }
    return <AuthContext.Provider value={{ auth, setAuth, cargando, cerrarSesion, autenticarUsuario }}>{children}</AuthContext.Provider>
}
export default AuthContext
