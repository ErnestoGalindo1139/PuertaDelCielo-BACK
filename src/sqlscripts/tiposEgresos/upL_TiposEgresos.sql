CREATE OR ALTER PROCEDURE upL_TiposEgresos
  @id_TipoEgreso INT = NULL,
  @nb_TipoEgreso NVARCHAR(100) = NULL,
  @sn_Activo INT = NULL
AS
BEGIN
  SET NOCOUNT ON;

  SELECT
    id_TipoEgreso,
    nb_TipoEgreso,
    sn_Activo,
    CASE
      WHEN sn_Activo = 1 THEN 'Activo'
      WHEN sn_Activo = 0 THEN 'Inactivo'
      ELSE 'Desconocido'
    END AS de_Estatus
  FROM TiposEgresos
  WHERE
        (@id_TipoEgreso IS NULL OR id_TipoEgreso = @id_TipoEgreso)
    AND (@nb_TipoEgreso IS NULL OR nb_TipoEgreso LIKE '%' + @nb_TipoEgreso + '%')
    AND (@sn_Activo IS NULL OR sn_Activo = @sn_Activo)
  ORDER BY
    id_TipoEgreso
END;
GO
