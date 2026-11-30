import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

let connectionChecked = false;

export async function verifySupabaseConnection(): Promise<void> {
  if (connectionChecked) return;
  connectionChecked = true;

  const { data, count, error, status, statusText } = await supabase.from('clients').select('*', { count: 'exact' });

  if (error) {
    console.error('Error de conexión con Supabase:', error);
    return;
  }

  console.log('conexión correcta', {
    supabaseUrl,
    tabla: 'clients',
    status,
    statusText,
    totalRegistros: count ?? data?.length ?? 0,
    datos: data,
    cliente: supabase,
  });
}
