/**
 * CONFIGURAÇÃO GERAL DA GMB·PRO
 * Edite o número do WhatsApp abaixo quando estiver pronto para colocar em produção.
 * Formato internacional sem símbolos, ex: "5511999998888" (Brasil: 55 + DDD + Número)
 */
export const WHATSAPP_NUMBER: string = "5581989506387";

/**
 * Função utilitária para abrir o WhatsApp com mensagem personalizada
 */
export function openWhatsApp(message: string) {
  if (!WHATSAPP_NUMBER) {
    // Caso o número ainda não tenha sido configurado, abre prompt amigável ou link direto
    const defaultPhone = "";
    const url = defaultPhone
      ? `https://wa.me/${defaultPhone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Mensagens padrão para cada ponto de contato da página
 */
export const WHATSAPP_MESSAGES = {
  hero: "Olá! Vi a GMB·PRO e quero entender como melhorar a presença da minha empresa no Google.",
  otimizacao: "Olá! Tenho interesse na otimização completa do Google Perfil da Empresa (R$ 489 à vista ou 10x de R$ 60,53) e quero saber como começar.",
  finalCta: "Olá! Quero falar com um especialista sobre o Google Perfil da minha empresa.",
  header: "Olá! Gostaria de conversar com um especialista da GMB·PRO sobre o perfil da minha empresa no Google.",
  specialist: "Olá! Gostaria de falar diretamente com o especialista sobre o Google Perfil da minha empresa.",
  customSearch: (query: string) => `Olá! Vi a GMB·PRO e gostaria de saber como colocar minha empresa nas buscas por "${query}".`,
  calculator: (ticket: number, clients: number, total: number) => 
    `Olá! Fiz a simulação na GMB·PRO com ticket médio de R$ ${ticket} e ${clients} novos clientes (potencial de R$ ${total}) e quero otimizar meu perfil.`,
};

/**
 * Itens analisados no Perfil da Empresa (Checklist Oficial)
 */
export const CHECKLIST_ITEMS = [
  { id: 1, title: "Categoria principal", desc: "A escolha exata que define seu nicho nos algoritmos de proximidade." },
  { id: 2, title: "Categorias secundárias", desc: "Expansão de termos para capturar serviços correlatos e buscas complementares." },
  { id: 3, title: "Nome e informações", desc: "Diretrizes estritas do Google para evitar suspensões ou penalidades no mapa." },
  { id: 4, title: "Descrição estratégica", desc: "Texto persuasivo com palavras-chave geográficas e diferenciais do negócio." },
  { id: 5, title: "Serviços detalhados", desc: "Estruturação de cada serviço com descrições individuais e faixas de preço." },
  { id: 6, title: "Produtos quando aplicável", desc: "Criação de vitrine no perfil com chamadas diretas para ação e fotos." },
  { id: 7, title: "Horários de funcionamento", desc: "Configuração de horários regulares, especiais, feriados e horários de pico." },
  { id: 8, title: "Telefone e canais rápidos", desc: "Conexão de linha direta e botão de WhatsApp/ligação verificado." },
  { id: 9, title: "Site e links de destino", desc: "Parâmetros de rastreamento e direcionamento para página de alta conversão." },
  { id: 10, title: "Endereço e área de atendimento", desc: "Raio de atuação e bairros atendidos configurados sem ambiguidades." },
  { id: 11, title: "Fotos de alta qualidade", desc: "Fotos de fachada, ambiente interno, equipe, produtos e identidade visual." },
  { id: 12, title: "Conteúdo e postagens do perfil", desc: "Atualizações periódicas com novidades, avisos e ofertas ativas." },
  { id: 13, title: "Avaliações e respostas", desc: "Auditoria das notas atuais e padrão profissional para respostas aos clientes." },
  { id: 14, title: "Estratégia de novas avaliações", desc: "Método para coletar depoimentos positivos recorrentes de clientes reais." },
  { id: 15, title: "Elementos de conversão", desc: "Botões de solicitação de cotação, rotas rápidas e links de reserva." },
  { id: 16, title: "Oportunidades de melhoria", desc: "Mapeamento dos atributos não preenchidos que concorrentes aproveitam." },
];

/**
 * Perguntas Frequentes (FAQ)
 */
export const FAQ_ITEMS = [
  {
    question: "Preciso passar minha senha do Google?",
    answer: "Não. O acesso pode ser realizado através dos mecanismos de gerenciamento disponíveis no Perfil da Empresa, onde você nos concede permissão de administrador ou gerente via seu próprio painel, sem necessidade de compartilhar sua senha pessoal.",
  },
  {
    question: "Em quanto tempo aparecem os resultados?",
    answer: "Cada negócio possui uma realidade diferente. O trabalho começa com a estruturação e otimização do perfil, e a evolução depende de diversos fatores, incluindo mercado, concorrência, relevância, distância e comportamento dos usuários na região.",
  },
  {
    question: "Vocês garantem Top 3?",
    answer: "Não. Nenhum profissional sério pode garantir uma posição específica no Google, pois as diretrizes do próprio Google proíbem essa promessa. O objetivo da GMB·PRO é melhorar a estrutura, relevância e aproveitamento do perfil seguindo as melhores práticas e diretrizes oficiais.",
  },
  {
    question: "É mensalidade ou pagamento único?",
    answer: "Pagamento único. A otimização completa custa R$ 489 à vista (com desconto) ou em 10x de R$ 60,53 no cartão, sem mensalidade e sem contrato de acompanhamento.",
  },
  {
    question: "O que está incluído na otimização?",
    answer: "Diagnóstico do perfil, categorias, informações e horários, descrição estratégica com SEO local, serviços cadastrados, organização das fotos, canais de contato e relatório do que foi ajustado.",
  },
  {
    question: "Serve para qualquer empresa?",
    answer: "O serviço é especialmente direcionado para negócios locais que atendem clientes presencialmente ou que prestam serviços em uma área geográfica específica e utilizam o Google Perfil da Empresa para serem encontrados.",
  },
];
