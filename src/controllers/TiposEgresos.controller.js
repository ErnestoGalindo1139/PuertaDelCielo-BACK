// import { deleteResena } from '../dao/resenas.dao.js';
// import { updateResena } from '../dao/resenas.dao.js';

import {
  createTiposEgresos,
  deleteTiposEgresos,
  getTiposEgresos,
  getTiposEgresosPorID,
  updateTiposEgresos,
} from '../dao/TiposEgresos.dao.js';

// Obtener todos los tipos de egresos
export const obtenerTiposEgresos = async (req, res) => {
  try {
    const tipos = await getTiposEgresos(req.body);
    res.json({ success: true, body: tipos || [] });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener tipos de egresos',
      error: error.message || error,
    });
  }
};

// Obtener un tipo de titular por ID
export const obtenerTiposEgresosPorID = async (req, res) => {
  const { id } = req.params;

  try {
    const tipo = await getTiposEgresosPorID(id);

    if (!tipo) {
      return res.status(404).json({
        success: false,
        message: 'Tipo de egreso no encontrado',
      });
    }

    res.json({
      success: true,
      tipo,
    });
  } catch (error) {
    console.error('❌ Error al obtener tipo de egreso:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener tipo de egreso',
      error: error.message,
    });
  }
};

// ✅ Controlador Express — crearTiposEgresos
export const crearTiposEgresos = async (req, res) => {
  try {
    const result = await createTiposEgresos(req.body);

    if (!result.success) {
      // 🔹 Error funcional (validación, duplicado, etc.)
      return res.status(400).json(result);
    }

    // ✅ Éxito
    res.json({
      success: true,
      body: [],
      message: result.message || 'Tipo de egreso creado correctamente',
    });
  } catch (error) {
    console.error('❌ Error al crear tipo de egreso:', error);

    // ⚙️ Si viene desde SQL (RAISERROR u otro)
    if (error.number === 50000 && error.message) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    // 🔥 Error interno inesperado
    res.status(500).json({
      success: false,
      message: error.message,
      error: error.message,
    });
  }
};

export const actualizarTiposEgresos = async (req, res) => {
  try {
    const result = await updateTiposEgresos(req.body);

    if (!result.success) {
      // 🔹 Error funcional (validación, duplicado, etc.)
      return res.status(400).json(result);
    }

    // ✅ Éxito
    res.json({
      success: true,
      body: [],
      message: result.message || 'Tipo de egreso actualizado correctamente',
    });
  } catch (error) {
    console.error('❌ Error al actualizar tipo de egreso:', error);

    // ⚙️ Si viene desde SQL (RAISERROR u otro)
    if (error.number === 50000 && error.message) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    // 🔥 Error interno inesperado
    res.status(500).json({
      success: false,
      message: error.message,
      error: error.message,
    });
  }
};

export const eliminarTiposEgresos = async (req, res) => {
  try {
    const result = await deleteTiposEgresos(req.body);

    if (!result.success) {
      // 🔹 Error funcional (validación, duplicado, etc.)
      return res.status(400).json(result);
    }

    // ✅ Éxito
    res.json({
      success: true,
      body: [],
      message: result.message || 'Tipo de egreso eliminado correctamente',
    });
  } catch (error) {
    console.error('❌ Error al eliminar tipo de egreso:', error);

    // ⚙️ Si viene desde SQL (RAISERROR u otro)
    if (error.number === 50000 && error.message) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    // 🔥 Error interno inesperado
    res.status(500).json({
      success: false,
      message: error.message,
      error: error.message,
    });
  }
};
