-- Apagar todos os agendamentos existentes
DELETE FROM "public"."agendamentos";

-- Resetar todos os horários como disponíveis
UPDATE "public"."horarios_disponiveis" 
SET disponivel = true 
WHERE disponivel = false;

-- Verificar se a tabela agendamentos tem a coluna status
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name='agendamentos' 
        AND column_name='status'
    ) THEN
        ALTER TABLE "public"."agendamentos" 
        ADD COLUMN status TEXT DEFAULT 'agendado';
    END IF;
END $$;

-- Atualizar RLS para incluir status
CREATE POLICY "Anyone can read agendamentos"
ON "public"."agendamentos"
AS PERMISSIVE
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Admin can manage agendamentos"
ON "public"."agendamentos"
AS PERMISSIVE
FOR ALL
TO authenticated
USING (auth.email() = 'victor@admin.com')
WITH CHECK (auth.email() = 'victor@admin.com');

CREATE POLICY "Users can read own agendamentos"
ON "public"."agendamentos"
AS PERMISSIVE
FOR SELECT
TO authenticated
USING (user_email = auth.email());

CREATE POLICY "Users can insert own agendamentos"
ON "public"."agendamentos"
AS PERMISSIVE
FOR INSERT
TO authenticated
WITH CHECK (user_email = auth.email());

CREATE POLICY "Users can update own agendamentos"
ON "public"."agendamentos"
AS PERMISSIVE
FOR UPDATE
TO authenticated
USING (user_email = auth.email());
