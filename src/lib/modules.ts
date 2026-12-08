export const modules = [
  { slug: 'produtos', name: 'Produtos', group: 'Operação', description: 'Catálogo e acompanhamento comercial de produtos.', scope: ['Catálogo persistente', 'Preços e disponibilidade', 'Potencial comercial e atualização'] },
  { slug: 'mineracao', name: 'Mineração', group: 'Operação', description: 'Organização das futuras fontes de oportunidades.', scope: ['Fontes autorizadas', 'Critérios de seleção', 'Histórico de oportunidades'] },
  { slug: 'afiliados', name: 'Afiliados', group: 'Operação', description: 'Operação de afiliados separada das receitas de dropshipping.', scope: ['Redes e programas', 'Links de afiliados', 'Comissões confirmadas'] },
  { slug: 'dropshipping', name: 'Dropshipping', group: 'Operação', description: 'Estrutura para fornecedores e pedidos próprios.', scope: ['Fornecedores', 'Pedidos', 'Custos e disponibilidade'] },
  { slug: 'inteligencia-artificial', name: 'Inteligência Artificial', group: 'Inteligência', description: 'AI Control Center: provedores, modelos, limites e rastreabilidade.', scope: ['Provedores e modelos', 'Consumo e custos', 'Execuções e limites'] },
  { slug: 'divulgacao', name: 'Divulgação', group: 'Crescimento', description: 'Estrutura para distribuição autorizada de conteúdo.', scope: ['Destinos autorizados', 'Programação em nuvem', 'Histórico de publicações'] },
  { slug: 'telegram-whatsapp', name: 'Telegram e WhatsApp', group: 'Crescimento', description: 'Preparação para Telegram Bot API e WhatsApp Business Cloud API.', scope: ['Bots e canais autorizados', 'Consentimento e políticas', 'Templates e limites dos serviços'] },
  { slug: 'campanhas', name: 'Campanhas', group: 'Crescimento', description: 'Organização das futuras iniciativas comerciais.', scope: ['Objetivos e orçamento', 'Canais', 'Medição de resultados'] },
  { slug: 'automacoes', name: 'Automações', group: 'Inteligência', description: 'Estrutura do futuro motor de processamento em nuvem.', scope: ['Fila persistente e agendamento', 'Tentativas e idempotência', 'Pausa, limites e logs'] },
  { slug: 'monitoramento', name: 'Monitoramento', group: 'Gestão', description: 'Visibilidade operacional baseada em verificações reais.', scope: ['Saúde dos serviços', 'Falhas e execuções', 'Auditoria administrativa'] },
  { slug: 'financeiro', name: 'Financeiro', group: 'Gestão', description: 'Estrutura financeira com separação das origens de receita.', scope: ['Comissões de afiliados', 'Receitas e custos de dropshipping', 'Publicidade, ferramentas e APIs', 'Lucro e projeções'] },
  { slug: 'relatorios', name: 'Relatórios', group: 'Gestão', description: 'Análises futuras baseadas exclusivamente em registros persistidos.', scope: ['Filtros de período', 'Comparativos', 'Exportações autorizadas'] },
  { slug: 'integracoes', name: 'Integrações', group: 'Gestão', description: 'Catálogo de serviços previstos. Nenhuma conexão é presumida.', scope: ['Registro administrativo', 'Credenciais somente no backend', 'Validação e histórico de sincronização'] },
  { slug: 'configuracoes', name: 'Configurações', group: 'Gestão', description: 'Preferências e parâmetros administrativos da plataforma.', scope: ['Preferências persistentes', 'Parâmetros operacionais', 'Segurança e auditoria'] },
] as const;

export const providers = [
  { name: 'Shopee', category: 'Marketplaces' },
  { name: 'Mercado Livre', category: 'Marketplaces' },
  { name: 'Amazon', category: 'Marketplaces' },
  { name: 'KaBuM!', category: 'Marketplaces' },
  { name: 'Awin', category: 'Redes de afiliados' },
  { name: 'Rakuten', category: 'Redes de afiliados' },
  { name: 'Outras redes', category: 'Redes de afiliados' },
  { name: 'Telegram', category: 'Comunicação' },
  { name: 'WhatsApp Business', category: 'Comunicação' },
  { name: 'OpenAI', category: 'Inteligência artificial' },
  { name: 'Google Gemini', category: 'Inteligência artificial' },
  { name: 'Anthropic Claude', category: 'Inteligência artificial' },
  { name: 'Geração de imagens', category: 'Inteligência artificial' },
] as const;

export const agents = ['Minerador', 'Produtos', 'Afiliados', 'Anúncios', 'Imagens', 'Divulgação', 'Financeiro', 'Monitoramento', 'Otimização'];
