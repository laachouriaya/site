/*
  # Création de la table demo_requests

  1. Nouvelle table
    - `demo_requests`
      - `id` (uuid, clé primaire) - Identifiant unique de la demande
      - `first_name` (text, requis) - Prénom du demandeur
      - `last_name` (text, requis) - Nom du demandeur
      - `email` (text, requis) - Adresse email du demandeur
      - `phone` (text, requis) - Numéro de téléphone du demandeur
      - `company_name` (text, requis) - Nom de l'entreprise
      - `company_website` (text, optionnel) - Site web de l'entreprise
      - `created_at` (timestamptz) - Date et heure de la demande
  
  2. Sécurité
    - Activation de RLS sur la table `demo_requests`
    - Politique permettant à tous les utilisateurs (y compris non authentifiés) d'insérer des demandes
    - Aucune politique de lecture pour protéger la confidentialité des données
*/

CREATE TABLE IF NOT EXISTS demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company_name text NOT NULL,
  company_website text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permettre à tous d'insérer des demandes de démonstration"
  ON demo_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);