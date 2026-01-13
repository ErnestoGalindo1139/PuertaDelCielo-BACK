CREATE OR ALTER PROCEDURE upU_TiposEgresos
  @id_TipoEgreso INT,
  @nb_TipoEgreso NVARCHAR(100)
AS
BEGIN
  BEGIN TRY
    BEGIN TRANSACTION;

    -- ⚠️ 1️⃣ Validaciones básicas
    IF @id_TipoEgreso IS NULL OR @id_TipoEgreso <= 0
    BEGIN
      RAISERROR('Debe especificar un ID de tipo de egreso válido.', 16, 1);
      ROLLBACK TRANSACTION;
      RETURN;
    END;

    IF @nb_TipoEgreso IS NULL OR LTRIM(RTRIM(@nb_TipoEgreso)) = ''
    BEGIN
      RAISERROR('El nombre del tipo de egreso es obligatorio.', 16, 1);
      ROLLBACK TRANSACTION;
      RETURN;
    END;

    -- ⚠️ 2️⃣ Validar que el registro exista
    IF NOT EXISTS (SELECT 1 FROM TiposEgresos WHERE id_TipoEgreso = @id_TipoEgreso)
    BEGIN
      RAISERROR('El tipo de egreso especificado no existe.', 16, 1);
      ROLLBACK TRANSACTION;
      RETURN;
    END;

    -- ⚠️ 3️⃣ Validar que el nombre no esté duplicado en otro registro
    IF EXISTS (
      SELECT 1
      FROM TiposEgresos
      WHERE nb_TipoEgreso = @nb_TipoEgreso
        AND id_TipoEgreso <> @id_TipoEgreso
    )
    BEGIN
      RAISERROR('Ya existe otro tipo de egreso con el mismo nombre.', 16, 1);
      ROLLBACK TRANSACTION;
      RETURN;
    END;

    -- 🧱 4️⃣ Actualizar registro
    UPDATE TiposEgresos
    SET nb_TipoEgreso = @nb_TipoEgreso
    WHERE id_TipoEgreso = @id_TipoEgreso;

    COMMIT TRANSACTION;

    -- ✅ Resultado final
    SELECT
      1 AS success,
      CONCAT('Tipo de egreso "', @nb_TipoEgreso, '" actualizado correctamente.') AS message,
      @id_TipoEgreso AS id_TipoEgreso;

  END TRY

  BEGIN CATCH
    IF @@TRANCOUNT > 0
      ROLLBACK TRANSACTION;

    DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
    RAISERROR(@ErrorMessage, 16, 1);
  END CATCH;
END;
GO
