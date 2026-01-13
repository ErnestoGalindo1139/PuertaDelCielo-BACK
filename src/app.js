import express from 'express';
import cors from 'cors';

// 📦 Importar rutas existentes
import tiposEgresosRoutes from './routes/tiposEgresosRoutes.routes.js';

const app = express();

// 🧩 Configuración dinámica de CORS según entorno
const allowedOrigins = [
  'http://localhost:5173', // desarrollo local (Vite)
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // permite Postman, etc.
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS bloqueado para este origen: ' + origin));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // ✅ necesario para cookies
  })
);

// ✅ Middleware para parsear JSON
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ✅ Servir archivos estáticos (para acceder a las imágenes subidas)
// const __dirname = path.resolve();
// app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// 🧩 Rutas de la API
app.use('/tiposEgresos', tiposEgresosRoutes);

// Aqui se van a hacer todos los llamados a los Combos
app.use('/auth', loginRoutes);
app.use('/auth', refreshTokenRoutes);
app.use('/auth', userRoutes);

// Modulos

export default app;
