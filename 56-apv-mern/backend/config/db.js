import mongoose from "mongoose";

let conexionPendiente;

export default async function connectDB() {
    if (mongoose.connection.readyState === 1) return;
    if (!conexionPendiente) {
        const uri = process.env.MONGO_URI?.trim();
        if (!uri) throw Object.assign(new Error("Falta MONGO_URI"), { code: "MONGO_URI_MISSING" });

        conexionPendiente = mongoose.connect(uri, {
            serverSelectionTimeoutMS: 8000,
            connectTimeoutMS: 5000,
            bufferCommands: false
        }).finally(() => { conexionPendiente = undefined; });
    }
    await conexionPendiente;
}

export function registrarErrorDB(operacion, error) {
    const motivo = error.reason?.type;
    console.error(`APV MongoDB: ${operacion}`, {
        tipo: error.name,
        codigo: error.code ?? error.cause?.code,
        topologia: motivo,
        causa: error.reason?.servers
            ? [...error.reason.servers.values()].find(servidor => servidor.error)?.error?.code
            : undefined
    });
}
