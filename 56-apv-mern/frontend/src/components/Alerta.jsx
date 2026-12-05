export default function Alerta({ alert }) {
    if (!alert?.msg) return null
    return <p role={alert.error ? "alert" : "status"} className={alert.error ? "notice error" : "notice success"}>{alert.msg}</p>
}
