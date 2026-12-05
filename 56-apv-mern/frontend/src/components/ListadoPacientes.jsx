import usePacientes from "../hooks/usePacientes.jsx"
import Paciente from "./Paciente.jsx"

export default function ListadoPacientes() {
    const { pacientes, cargando, error } = usePacientes()
    return <section className="panel records">
        <header className="records-head"><h2>Expedientes</h2>{!cargando && !error && <span>{pacientes.length}</span>}</header>
        {cargando ? <p role="status">Cargando expedientes…</p> : error ? <p role="alert" className="notice error">{error}</p> :
            pacientes.length ? pacientes.map(paciente => <Paciente key={paciente._id} paciente={paciente} />) :
            <div className="empty"><img alt="" src="/favicon.svg" width="42" height="42" /><h3>Aún no hay expedientes</h3><p>Registra tu primer paciente con el formulario.</p></div>}
    </section>
}
