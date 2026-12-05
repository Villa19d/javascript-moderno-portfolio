import { useRef } from "react"
import Campo from "./Campo.jsx"
import Alerta from "./Alerta.jsx"
import useSolicitud from "../hooks/useSolicitud.js"
import usePacientes from "../hooks/usePacientes.jsx"

export default function FormularioPaciente({ paciente = {} }) {
    const { guardarPaciente, setEdicion } = usePacientes()
    const { alerta, pendiente, ejecutar } = useSolicitud()
    const form = useRef(null)
    const editar = Boolean(paciente._id)
    function enviar(evento) {
        evento.preventDefault()
        const datos = Object.fromEntries(new FormData(evento.currentTarget))
        ejecutar(async () => {
            const resultado = await guardarPaciente({ ...datos, id: paciente._id })
            if (!resultado.ok) throw new Error(resultado.msg)
            if (editar) setEdicion({})
            else form.current.reset()
            return editar ? "Paciente actualizado." : "Paciente registrado."
        })
    }
    return <section className="panel">
        <h2>{editar ? "Editar paciente" : "Nuevo paciente"}</h2>
        <form ref={form} onSubmit={enviar}>
            <Campo etiqueta="Nombre de la mascota" name="nombre" defaultValue={paciente.nombre} required />
            <Campo etiqueta="Nombre del propietario" name="propietario" defaultValue={paciente.propietario} required />
            <Campo etiqueta="Correo del propietario" name="email" type="email" defaultValue={paciente.email} required />
            <Campo etiqueta="Fecha de alta" name="fecha" type="date" defaultValue={paciente.fecha?.slice(0, 10)} required />
            <label className="field"><span>Síntomas</span><textarea name="sintomas" rows="3" defaultValue={paciente.sintomas} required /></label>
            <Alerta alert={alerta} /><button className="primary" disabled={pendiente}>{editar ? "Guardar cambios" : "Registrar paciente"}</button>
            {editar && <button type="button" className="outline-link" onClick={() => setEdicion({})}>Cancelar edición</button>}
        </form>
    </section>
}
