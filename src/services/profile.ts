import { supabase } from './supabase';

export type Profile = {
  id: string;
  nome: string | null;
  telefone: string | null;
  foto_url: string | null;
  updated_at: string;
};

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle(); // <-- usa maybeSingle para não lançar erro se não encontrar

  if (error) {
    console.error('Erro ao buscar perfil:', error);
    return null;
  }
  
  // Se não encontrar perfil, cria um básico
  if (!data) {
    console.log('Perfil não encontrado, criando perfil básico...');
    return await createBasicProfile(userId);
  }
  
  return data as Profile | null;
}

// Função para criar perfil básico automaticamente
async function createBasicProfile(userId: string): Promise<Profile | null> {
  try {
    // Busca o email do usuário
    const { data: userData } = await supabase.auth.getUser();
    const email = userData.user?.email;
    
    // Usa parte do email como nome padrão
    const nomePadrao = email?.split('@')[0] || 'Cliente';
    
    const { data, error } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        nome: nomePadrao,
        telefone: null,
        foto_url: null,
      })
      .select()
      .single();

    if (error) {
      console.error('Erro ao criar perfil básico:', error);
      return null;
    }
    
    console.log('Perfil básico criado com nome:', nomePadrao);
    return data as Profile | null;
  } catch (error) {
    console.error('Erro em createBasicProfile:', error);
    return null;
  }
}

export async function upsertProfile(profile: {
  id: string;
  nome?: string;
  telefone?: string;
  foto_url?: string;
}): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .upsert(profile, { onConflict: 'id' })
    .select()
    .single();

  if (error) {
    console.error('Erro ao salvar perfil:', error);
    throw error;
  }
  return data as Profile | null;
}
