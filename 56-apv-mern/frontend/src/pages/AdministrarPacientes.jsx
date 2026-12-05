import FormularioPaciente from "../components/FormularioPaciente.jsx"
import ListadoPacientes from "../components/ListadoPacientes.jsx"
import usePacientes from "../hooks/usePacientes.jsx"

export default function AdministrarPacientes() {
    const { paciente } = usePacientes()
    return <>
        <p className="kicker">Panel de la clínica</p><h1>Pacientes</h1>
        <div className="patient-grid">
            <FormularioPaciente key={paciente?._id || "nuevo"} paciente={paciente} />
            <ListadoPacientes />
        </div>
    </>
}
