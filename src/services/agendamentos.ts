import { supabase } from './supabase';

export type Agendamento = {
  id: string;
  cliente_nome: string;
  servico: string;
  data_hora: string; // ISO string
  observacoes: string | null;
  user_id: string;
  barbeiro: string;
  status: 'agendado' | 'concluido' | 'cancelado';
};

export async function listarAgendamentos(): Promise<Agendamento[]> {
  // Primeiro, verificar e atualizar agendamentos que devem ser concluídos
  await verificarEAtualizarConcluidos();
  
  // Pega o usuário atual para filtrar por email
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Usuário não autenticado');

  let query = supabase
    .from('agendamentos')
    .select('*')
    .order('data_hora', { ascending: true });

  // Se for admin, não mostra os próprios agendamentos
  if (user.email === 'victor@admin.com') {
    query = query.neq('user_email', user.email);
  } else {
    // Se for cliente, mostra apenas os próprios agendamentos
    query = query.eq('user_email', user.email);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Erro ao listar agendamentos:', error);
    throw error;
  }

  console.log('listarAgendamentos -> user.email:', user.email);
  console.log('listarAgendamentos -> data:', data);
  return (data ?? []) as Agendamento[];
}

// Função para verificar e atualizar agendamentos concluídos
async function verificarEAtualizarConcluidos() {
  try {
    // Buscar agendamentos com mais de 1 hora que ainda estão como 'agendado'
    const umaHoraAtras = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    
    const { data, error } = await supabase
      .from('agendamentos')
      .update({ status: 'concluido' })
      .eq('status', 'agendado')
      .lt('data_hora', umaHoraAtras)
      .select();

    if (error) {
      console.error('Erro ao atualizar agendamentos concluídos:', error);
    } else if (data && data.length > 0) {
      console.log(`${data.length} agendamentos marcados como concluídos`);
      
      // Liberar horários que foram concluídos
      for (const agendamento of data) {
        const dataHora = new Date(agendamento.data_hora);
        const dataFormatada = dataHora.toISOString().split('T')[0];
        const horaFormatada = dataHora.toTimeString().split(' ')[0].substring(0, 5);
        
        await supabase
          .from('horarios_disponiveis')
          .update({ disponivel: true })
          .eq('barbeiro', agendamento.barbeiro)
          .eq('data', dataFormatada)
          .eq('horario', horaFormatada);
      }
    }
  } catch (e) {
    console.error('Erro em verificarEAtualizarConcluidos:', e);
  }
}

export async function criarAgendamento({
  cliente_nome,
  servico,
  data_hora,
  observacoes,
  barbeiro,
}: {
  cliente_nome?: string;
  servico: string;
  data_hora: string;
  observacoes?: string | null;
  barbeiro: string;
}) {
  // Pega o usuário atual para pegar o email
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Usuário não autenticado');

  // Se não informou cliente_nome, busca do perfil
  let nomeFinal = cliente_nome;
  if (!nomeFinal) {
    try {
      // Tenta buscar do perfil primeiro
      const { data: profile } = await supabase
        .from('profiles')
        .select('nome')
        .eq('id', user.id)
        .single();
      
      if (profile?.nome) {
        nomeFinal = profile.nome;
      } else {
        // Se não encontrar nome no perfil, usa parte do email
        const emailParts = user.email?.split('@');
        nomeFinal = emailParts?.[0] || 'Cliente';
        console.log('Perfil não encontrado, usando email como nome:', nomeFinal);
      }
    } catch (error) {
      // Se der erro na busca, usa parte do email
      const emailParts = user.email?.split('@');
      nomeFinal = emailParts?.[0] || 'Cliente';
      console.log('Erro ao buscar perfil, usando email como nome:', nomeFinal);
    }
  }

  // Verificar se já existe agendamento para este horário e barbeiro
  const dataHoraObj = new Date(data_hora);
  const dataFormatada = dataHoraObj.toISOString().split('T')[0];
  const horaFormatada = dataHoraObj.toTimeString().split(' ')[0].substring(0, 5);

  const { data: agendamentoExistente, error: erroVerificacao } = await supabase
    .from('agendamentos')
    .select('*')
    .eq('barbeiro', barbeiro)
    .eq('data_hora', data_hora)
    .in('status', ['agendado', 'confirmado'])
    .single();

  if (agendamentoExistente) {
    throw new Error('Este horário já está agendado para este barbeiro. Por favor, escolha outro horário.');
  }

  const { data, error } = await supabase
    .from('agendamentos')
    .insert({
      cliente_nome: nomeFinal,
      servico,
      data_hora,
      observacoes,
      user_id: user.id,
      user_email: user.email,
      barbeiro,
      status: 'agendado', // Novo campo
    })
    .select()
    .single();

  if (error) {
    console.error('Erro ao criar agendamento:', error);
    throw error;
  }

  // Bloquear o horário na tabela de horários disponíveis
  const { error: erroBloqueio } = await supabase
    .from('horarios_disponiveis')
    .update({ disponivel: false })
    .eq('barbeiro', barbeiro)
    .eq('data', dataFormatada)
    .eq('horario', horaFormatada);

  if (erroBloqueio) {
    console.error('Erro ao bloquear horário:', erroBloqueio);
    // Não falha o agendamento, mas loga o erro
  }

  console.log('Agendamento criado e horário bloqueado:', data);
  return data;
}
