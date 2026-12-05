import usePacientes from "../hooks/usePacientes.jsx"

export default function Paciente({ paciente }) {
    const { setEdicion, eliminarPaciente } = usePacientes()
    const { nombre, propietario, email, fecha, sintomas, _id } = paciente
    return <article className="record">
        <h3>{nombre}</h3>
        <dl>
            <dt>Propietario</dt><dd>{propietario}</dd>
            <dt>Correo</dt><dd>{email}</dd>
            <dt>Fecha de alta</dt><dd>{new Date(fecha).toLocaleDateString("es-MX", { dateStyle: "long", timeZone: "UTC" })}</dd>
            <dt>Síntomas</dt><dd>{sintomas}</dd>
        </dl>
        <div className="record-actions">
            <button className="outline-link" onClick={() => setEdicion(paciente)}>Editar</button>
            <button className="text-danger" onClick={() => eliminarPaciente(_id)}>Eliminar</button>
        </div>
    </article>
}
