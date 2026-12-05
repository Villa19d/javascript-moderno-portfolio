import { Link } from "react-router-dom"
import Campo from "../components/Campo.jsx"
import Alerta from "../components/Alerta.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import clienteAxios from "../config/axios.jsx"

export default function Registrar() {
    const { pendiente, alerta, ejecutar } = useSolicitud()
    function enviar(evento) {
        evento.preventDefault()
        const { nombre, email, password, repetir } = Object.fromEntries(new FormData(evento.currentTarget))
        ejecutar(async () => {
            if (password !== repetir) throw new Error("Las contraseñas deben coincidir.")
            const { data } = await clienteAxios.post("/veterinarios", { nombre, email, password })
            return data.msj
        })
    }
    return <>
        <p className="kicker">Registro profesional</p><h1>Crear cuenta</h1>
        <p className="intro">Registra tus datos y confirma tu correo para abrir tu espacio de pacientes.</p>
        <form onSubmit={enviar}>
            <Campo etiqueta="Nombre" name="nombre" autoComplete="name" required />
            <Campo etiqueta="Correo electrónico" name="email" type="email" autoComplete="email" required />
            <Campo etiqueta="Contraseña" name="password" type="password" minLength={6} autoComplete="new-password" placeholder="Mínimo 6 caracteres" required />
            <Campo etiqueta="Confirmar contraseña" name="repetir" type="password" autoComplete="new-password" required />
            <Alerta alert={alerta} /><button className="primary" disabled={pendiente}>{pendiente ? "Creando cuenta…" : "Crear cuenta"} <span aria-hidden="true">→</span></button>
        </form>
        <p className="form-footer">¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link></p>
    </>
}
