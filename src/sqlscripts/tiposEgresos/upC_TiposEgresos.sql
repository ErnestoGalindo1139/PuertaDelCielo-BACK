CREATE OR ALTER PROCEDURE upC_TiposEgresos
  @nb_TipoEgreso NVARCHAR(100) = NULL
AS
BEGIN
  BEGIN TRY
    BEGIN TRANSACTION;

    DECLARE @id_TipoEgreso INT;

    -- 🧮 1️⃣ Obtener el siguiente id disponible
    SELECT @id_TipoEgreso = ISNULL(MAX(id_TipoEgreso), 0) + 1
    FROM TiposEgresos;

    -- ⚠️ 2️⃣ Validaciones básicas
    IF @nb_TipoEgreso IS NULL OR @nb_TipoEgreso = ''
    BEGIN
      RAISERROR('El nombre del tipo de egreso es obligatorio.', 16, 1);
      ROLLBACK TRANSACTION;
      RETURN;
    END;

    -- 🧱 3️⃣ Insertar tipo de egreso
    INSERT INTO TiposEgresos
    (
      id_TipoEgreso,
      nb_TipoEgreso,
      fh_Registro,
      sn_Activo
    )
    VALUES
    (
      @id_TipoEgreso,
      @nb_TipoEgreso,
      GETDATE(),
      1
    );

    COMMIT TRANSACTION;

    -- ✅ Resultado final
    SELECT
      1 AS success,
      CONCAT('Tipo de egreso "', @nb_TipoEgreso, '" creado correctamente.') AS message,
      @id_TipoEgreso AS iid_TipoEgreso;

  END TRY

  BEGIN CATCH
    IF @@TRANCOUNT > 0
      ROLLBACK TRANSACTION;

    DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
    RAISERROR(@ErrorMessage, 16, 1);
  END CATCH;
END;
GO