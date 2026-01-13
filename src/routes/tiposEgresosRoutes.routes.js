import express from 'express';
import {
  obtenerTiposEgresos,
  crearTiposEgresos,
  actualizarTiposEgresos,
  eliminarTiposEgresos,
} from '../controllers/TiposEgresos.controller.js';
// import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

/* =====================================================
  📘 CRUD DE TIPOS DE TITULARES DE CUENTAS
  ===================================================== */

// Sin autenticación de Token JWT
router.get('/getTiposEgresos', obtenerTiposEgresos);
router.post('/getTiposEgresosFiltros', obtenerTiposEgresos);
router.post('/createTiposEgresos', crearTiposEgresos);
router.post('/updateTiposEgresos', actualizarTiposEgresos);
router.post('/deleteTiposEgresos', eliminarTiposEgresos);
// // 🔹 Eliminar reseña (requiere login)
// router.delete('/deleteResenas', verifyToken, eliminarResena);

export default router;
