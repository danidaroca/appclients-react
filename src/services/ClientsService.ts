import { supabase } from '../config/supabase';
import type { Client } from '../interfaces/Client';

export async function getClients(): Promise<Client[]> {
  const { data, error } = await supabase.from('clients').select('*').order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function createClientRecord(client: Omit<Client, 'id' | 'created_at'>): Promise<Client> {
  const { data, error } = await supabase.from('clients').insert([client]).select().single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
