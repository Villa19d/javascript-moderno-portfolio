export default function Campo({ etiqueta, name, type = "text", ...props }) {
    return <label className="field">
        <span>{etiqueta}</span>
        <input name={name} type={type} {...props} />
    </label>
}
