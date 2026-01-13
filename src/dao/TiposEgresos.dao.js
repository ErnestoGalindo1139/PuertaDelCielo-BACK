import { getConnection, sql } from '../database/connection.js';

export const getTiposEgresos = async (filtros) => {
  const pool = await getConnection();
  const result = await pool
    .request()
    .input('id_TipoEgreso', sql.Int, filtros?.id_TipoEgreso || null)
    .input('nb_TipoEgreso', sql.NVarChar(100), filtros?.nb_TipoEgreso || null)
    .input('sn_Activo', sql.Int, filtros?.sn_Activo || null)
    .execute('upL_TiposEgresos');
  return result.recordset;
};

// ✅ Obtener tipo de titular de egreso por ID
export const getTiposEgresosPorID = async (id) => {
  const pool = await getConnection();
  const result = await pool
    .request()
    .input('id', sql.Int, id)
    .execute('upL_TiposEgresos');
  return result.recordset[0];
};

// ✅ Crear tipo de titular de egreso mediante SP
export const createTiposEgresos = async (tipo) => {
  const pool = await getConnection();

  console.log(tipo);

  const result = await pool
    .request()
    .input('nb_TipoEgreso', sql.NVarChar(255), tipo.nb_TipoEgreso || null)
    .execute('upC_TiposEgresos');

  // 👇 Seguridad: revisa si el procedimiento devolvió algo
  const row = result?.recordset?.[0];

  // Siempre devolver un objeto consistente
  return {
    success: row?.success || 1,
    message: row?.message || 'Tipo de titular de egreso creado correctamente.',
  };
};

export const updateTiposEgresos = async (tipo) => {
  const pool = await getConnection();

  console.log(tipo);

  const result = await pool
    .request()
    .input('id_TipoEgreso', sql.Int, tipo.id_TipoEgreso || null)
    .input('nb_TipoEgreso', sql.NVarChar(255), tipo.nb_TipoEgreso || null)
    .execute('upU_TiposEgresos');

  // 👇 Seguridad: revisa si el procedimiento devolvió algo
  const row = result?.recordset?.[0];

  // Siempre devolver un objeto consistente
  return {
    success: row?.success || 1,
    message:
      row?.message || 'Tipo de titular de egreso actualizado correctamente.',
  };
};

export const deleteTiposEgresos = async (tipo) => {
  const pool = await getConnection();

  console.log(tipo);

  const result = await pool
    .request()
    .input('id_TipoEgreso', sql.Int, tipo.id_TipoEgreso || null)
    .input('sn_Activo', sql.Int, tipo.sn_Activo || null)
    .execute('upU_TiposEgresos_ActivarDesactivar');

  // 👇 Seguridad: revisa si el procedimiento devolvió algo
  const row = result?.recordset?.[0];

  // Siempre devolver un objeto consistente
  return {
    success: row?.success || 1,
    message:
      row?.message || 'Tipo de titular de egreso actualizado correctamente.',
  };
};
