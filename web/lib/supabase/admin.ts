import { createClient } from "@supabase/supabase-js";

/**
 * Client service_role : bypasse RLS, réservé au job de notification qui doit
 * lire/écrire les chevaux et profils de tous les utilisateurs. Ne jamais
 * importer ce module depuis un Client Component.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
