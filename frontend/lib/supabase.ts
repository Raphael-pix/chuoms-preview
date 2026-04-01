import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export const getAccessToken = async (): Promise<string | null> => {
  const { data, error } = await supabase.auth.getSession();

  if (error) return null;

  return data.session?.access_token ?? null;
};
