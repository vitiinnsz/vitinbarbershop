import { supabase } from './supabase';

export type HorarioDisponivel = {
  id: string;
  barbeiro: string;
  data: string; // YYYY-MM-DD
  horario: string; // HH:mm
  disponivel: boolean;
  created_at: string;
};

export async function buscarHorariosDisponiveis(barbeiro: string, data: string): Promise<string[]> {
  const { data: horarios, error } = await supabase
    .from('horarios_disponiveis')
    .select('horario')
    .eq('barbeiro', barbeiro)
    .eq('data', data)
    .eq('disponivel', true)
    .order('horario');

  if (error) {
    console.error('Erro ao buscar horários:', error);
    return [];
  }

  // Formata como HH:mm para exibição
  return (horarios ?? []).map((h: any) => {
    const time = h.horario;
    return time ? time.toString().substring(0, 5) : '';
  });
}

export async function bloquearHorario(barbeiro: string, data: string, horario: string): Promise<void> {
  const { error } = await supabase
    .from('horarios_disponiveis')
    .update({ disponivel: false })
    .eq('barbeiro', barbeiro)
    .eq('data', data)
    .eq('horario', horario);

  if (error) {
    console.error('Erro ao bloquear horário:', error);
    throw error;
  }
}

export async function liberarHorario(barbeiro: string, data: string, horario: string): Promise<void> {
  const { error } = await supabase
    .from('horarios_disponiveis')
    .update({ disponivel: true })
    .eq('barbeiro', barbeiro)
    .eq('data', data)
    .eq('horario', horario);

  if (error) {
    console.error('Erro ao liberar horário:', error);
    throw error;
  }
}
