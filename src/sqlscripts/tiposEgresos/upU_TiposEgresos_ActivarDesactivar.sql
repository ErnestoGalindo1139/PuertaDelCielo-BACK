CREATE OR ALTER PROCEDURE upU_TiposEgresos_ActivarDesactivar
  @id_TipoEgreso INT,
  @sn_Activo     INT
AS
BEGIN
  SET NOCOUNT ON;

  BEGIN TRY
    BEGIN TRANSACTION;

    -- 🧩 1️⃣ Validar existencia
    IF NOT EXISTS (SELECT 1 FROM TiposEgresos WHERE id_TipoEgreso = @id_TipoEgreso)
    BEGIN
      RAISERROR('El tipo de egreso especificado no existe.', 16, 1);
      ROLLBACK TRANSACTION;
      RETURN;
    END;

    -- 🧮 2️⃣ Calcular nuevo estado
    DECLARE @nuevoEstado INT = CASE WHEN @sn_Activo = 1 THEN 0 ELSE 1 END;

    -- 🧱 3️⃣ Actualizar registro
    UPDATE TiposEgresos
    SET sn_Activo = @nuevoEstado
    WHERE id_TipoEgreso = @id_TipoEgreso;

    COMMIT TRANSACTION;

    -- 🧠 5️⃣ Mensaje dinámico
    IF @nuevoEstado = 0
      SELECT 1 AS success, 'Tipo de egreso desactivado correctamente.' AS message;
    ELSE
      SELECT 1 AS success, 'Tipo de egreso activado correctamente.' AS message;

  END TRY

  BEGIN CATCH
    IF @@TRANCOUNT > 0
      ROLLBACK TRANSACTION;

    DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
    RAISERROR(@ErrorMessage, 16, 1);
  END CATCH;
END;
GO
