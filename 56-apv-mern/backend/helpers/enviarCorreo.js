import nodemailer from "nodemailer";

export class ErrorCorreo extends Error {}

export async function enviarCorreo({ email, subject, texto, ruta, token }) {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const smtpUser = process.env.EMAIL_USER?.trim();
    const remitente = process.env.EMAIL_FROM?.trim() || (!apiKey && smtpUser);
    const sitio = process.env.FRONTEND_URL?.trim();
    try {
        if (!remitente || !sitio) throw new Error("Falta EMAIL_FROM o FRONTEND_URL");
        const enlace = new URL(ruta + encodeURIComponent(token), sitio);
        if (!["https:", "http:"].includes(enlace.protocol)) throw new Error("FRONTEND_URL inválida");
        if (!/^[^\s@,;<>]+@[^\s@,;<>]+$/.test(email)) throw new Error("Destinatario inválido");
        const mensaje = { from: remitente, to: email, subject, text: texto + "\n\n" + enlace.href };
        if (apiKey) {
            const respuesta = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
                body: JSON.stringify(mensaje),
                signal: AbortSignal.timeout(10000)
            });
            if (!respuesta.ok) throw new Error(`Resend HTTP ${respuesta.status}`);
            const { id } = await respuesta.json();
            if (!id) throw new Error("Resend no confirmó la aceptación");
            console.info("APV correo aceptado por Resend", id);
            return;
        }
        const host = process.env.EMAIL_HOST?.trim();
        const port = Number(process.env.EMAIL_PORT);
        const pass = process.env.EMAIL_PASS?.trim();
        if (!host || !Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Falta configurar el transporte de correo");
        const transporte = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: smtpUser || pass ? { user: smtpUser, pass } : undefined,
            connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10000
        });
        const info = await transporte.sendMail(mensaje);
        if (!info.accepted.length) throw new Error("SMTP no aceptó el mensaje");
        console.info("APV correo aceptado por SMTP", info.messageId);
    } catch (error) {
        // Los errores SMTP pueden incluir destinatarios. Registrar solo su código.
        console.error("APV fallo de correo", error.code || error.message, error.responseCode || "");
        throw new ErrorCorreo("El servicio de correo no pudo confirmar el envío. Inténtalo de nuevo.");
    }
}
