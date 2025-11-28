import { supabase } from './supabase';

export async function uploadProfilePhoto(userId: string, uri: string): Promise<string | null> {
  try {
    // Converte URI para Blob (necessário para upload no React Native)
    const response = await fetch(uri);
    const blob = await response.blob();
    const fileName = `${userId}/profile.jpg`;
    const { data, error } = await supabase.storage
      .from('profiles')
      .upload(fileName, blob, {
        contentType: 'image/jpeg',
        upsert: true,
      });

    if (error) {
      console.error('Erro ao fazer upload:', error);
      return null;
    }

    // Pega URL pública
    const { data: { publicUrl } } = supabase.storage
      .from('profiles')
      .getPublicUrl(fileName);

    return publicUrl;
  } catch (e) {
    console.error('Erro inesperado no upload:', e);
    return null;
  }
}
