import express from "express";
import connectDB, { registrarErrorDB } from "./config/db.js";
import dotenv from "dotenv";
import veterinarioRoutes from "./routes/veterinarioRoutes.js";
import pacienteRoutes from "./routes/pacienteRoutes.js";
import cors from "cors";

// 1. Configurar dotenv ANTES que cualquier otra cosa
dotenv.config();

const app = express();

const corsOptions = {
    origin: function (origin, callback) {
        const dominiosPermitidos = [
            process.env.FRONTEND_URL,
            "https://adminpacientesmern.netlify.app"
        ];

        // Limpia comillas, espacios y barras diagonales finales
        const cleanDominio = (url) => url?.replace(/['"]/g, '').replace(/\/$/, '').trim();

        if (!origin || dominiosPermitidos.some(dominio => cleanDominio(dominio) === cleanDominio(origin))) {
            callback(null, true);
        } else {
            console.error(`⚠️ Origen bloqueado por CORS: ${origin}. Variables permitidas: ${process.env.FRONTEND_URL}`);
            callback(new Error("Acceso a la API no permitido desde ese dominio por Cors"));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Durante un arranque en frío, la primera petición espera la conexión.
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
    } catch (error) {
        registrarErrorDB("conexión", error);
        return res.status(503).json({ error: "La base de datos no está disponible. Intenta de nuevo en unos minutos." });
    }
    next();
});


app.use("/api/veterinarios", veterinarioRoutes);
app.use("/api/pacientes", pacienteRoutes);

const PORT = process.env.PORT || 4000;
if (!process.env.VERCEL) {
    app.listen(PORT, process.env.HOST || undefined, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
}

// Exportar la app para Vercel Serverless Functions
export default app;