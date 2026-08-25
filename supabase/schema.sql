-- ==============================================================================
-- STEP COUNTER - Schéma de base de données & Sécurité RLS
-- ==============================================================================

-- 1. Création de la table principale des pas quotidiens
CREATE TABLE IF NOT EXISTS public.daily_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    step_count INTEGER NOT NULL DEFAULT 0 CHECK (step_count >= 0),
    target_goal INTEGER NOT NULL DEFAULT 10000 CHECK (target_goal > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    -- Contrainte d'unicité : une seule entrée par utilisateur et par date
    CONSTRAINT unique_user_date UNIQUE (user_id, date)
);

-- 2. Index pour accélérer la recherche par utilisateur et date (historique récent)
CREATE INDEX IF NOT EXISTS idx_daily_steps_user_date ON public.daily_steps (user_id, date DESC);

-- 3. Fonction & Trigger pour mettre à jour automatiquement le champ updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_updated_at ON public.daily_steps;
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.daily_steps
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- 4. Activation de Row Level Security (RLS)
ALTER TABLE public.daily_steps ENABLE ROW LEVEL SECURITY;

-- 5. Politiques RLS (Row Level Security)
-- Chaque utilisateur ne peut voir, insérer, modifier ou supprimer QUE ses propres pas.

-- SELECT : Lecture
CREATE POLICY "Users can view their own steps"
    ON public.daily_steps
    FOR SELECT
    USING (auth.uid() = user_id);

-- INSERT : Ajout
CREATE POLICY "Users can insert their own steps"
    ON public.daily_steps
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- UPDATE : Modification
CREATE POLICY "Users can update their own steps"
    ON public.daily_steps
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- DELETE : Suppression
CREATE POLICY "Users can delete their own steps"
    ON public.daily_steps
    FOR DELETE
    USING (auth.uid() = user_id);

-- 6. Attribution des privilèges pour le rôle authenticated
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.daily_steps TO authenticated;


