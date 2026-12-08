export type ModuleDefinition = {
  slug: string
  name: string
  group: 'Comercial' | 'Inteligência' | 'Operações' | 'Gestão'
  description: string
  capabilities: readonly string[]
}

export const modules: readonly ModuleDefinition[] = [
  { slug: 'produtos', name: 'Produtos', group: 'Comercial', description: 'Catálogo comercial e acompanhamento de ofertas.', capabilities: ['Produtos monitorados e ativos', 'Preços, descontos e estoque', 'Potencial comercial e atualização por marketplace'] },
  { slug: 'mineracao', name: 'Mineração', group: 'Comercial', description: 'Descoberta de oportunidades com fontes identificadas.', capabilities: ['Fontes de pesquisa autorizadas', 'Critérios de seleção', 'Histórico de oportunidades'] },
  { slug: 'afiliados', name: 'Afiliados', group: 'Comercial', description: 'Operações de afiliados separadas das vendas próprias.', capabilities: ['Redes e programas', 'Links e atribuição', 'Comissões previstas e confirmadas'] },
  { slug: 'dropshipping', name: 'Dropshipping', group: 'Comercial', description: 'Operações com fornecedores e pedidos de venda.', capabilities: ['Fornecedores', 'Pedidos e atendimento', 'Custos e disponibilidade'] },
  { slug: 'inteligencia-artificial', name: 'Inteligência Artificial', group: 'Inteligência', description: 'AI Control Center para provedores, custos e agentes.', capabilities: ['Provedores: OpenAI, Google Gemini, Anthropic Claude e geração de imagens', 'Modelos, limites e custos por provedor', 'Credenciais exclusivamente no backend', 'Agentes: Minerador, Produtos, Afiliados, Anúncios e Imagens', 'Agentes: Divulgação, Financeiro, Monitoramento e Otimização', 'Histórico de utilização e logs de execução'] },
  { slug: 'divulgacao', name: 'Divulgação', group: 'Operações', description: 'Planejamento de publicações em destinos autorizados.', capabilities: ['Canais e destinos permitidos', 'Programação e histórico de mensagens', 'Relatórios por canal e campanha'] },
  { slug: 'telegram-whatsapp', name: 'Telegram e WhatsApp', group: 'Operações', description: 'Comunicação por APIs oficiais, respeitando consentimento e políticas.', capabilities: ['Telegram Bot API e bots autorizados', 'WhatsApp Business Cloud API', 'Consentimentos, modelos aprovados e limites de envio'] },
  { slug: 'campanhas', name: 'Campanhas', group: 'Comercial', description: 'Organização de campanhas e atribuição de resultados.', capabilities: ['Objetivos e canais', 'Custos de publicidade', 'Conversões verificadas'] },
  { slug: 'automacoes', name: 'Automações', group: 'Operações', description: 'Base conceitual para execução em nuvem, independente do navegador.', capabilities: ['Agendamento no servidor e filas persistentes', 'Workers, retentativas limitadas e idempotência', 'Pausa, retomada, falhas e logs', 'Limites de concorrência e execução'] },
  { slug: 'monitoramento', name: 'Monitoramento', group: 'Operações', description: 'Visibilidade sobre disponibilidade e execução dos serviços.', capabilities: ['Saúde e última verificação por serviço', 'Falhas de API e execuções', 'Alertas e consumo', 'Auditoria administrativa sem segredos nos logs'] },
  { slug: 'financeiro', name: 'Financeiro', group: 'Gestão', description: 'Visão financeira com separação explícita por origem da receita.', capabilities: ['Vendas de afiliados e comissões', 'Receita de dropshipping e custos de fornecedores', 'Publicidade e assinaturas de ferramentas', 'Custos de APIs e inteligência artificial', 'Lucro líquido e projeções com metodologia identificada'] },
  { slug: 'relatorios', name: 'Relatórios', group: 'Gestão', description: 'Consolidação de informações verificadas, com período e origem.', capabilities: ['Relatórios operacionais', 'Comparação de períodos', 'Conversão e desempenho comercial'] },
  { slug: 'integracoes', name: 'Integrações', group: 'Inteligência', description: 'Central de conexões com credenciais protegidas no backend.', capabilities: ['Marketplaces: Shopee, Mercado Livre, Amazon e KaBuM!', 'Afiliados: Awin, Rakuten e outras redes', 'Comunicação: Telegram e WhatsApp Business', 'IA: OpenAI, Google Gemini, Anthropic Claude e imagens', 'Validação real, última sincronização e erros sanitizados'] },
  { slug: 'configuracoes', name: 'Configurações', group: 'Gestão', description: 'Preferências e parâmetros administrativos da plataforma.', capabilities: ['Perfil, avatar e preferências persistentes', 'Parâmetros do sistema', 'Políticas e limites administrativos'] },
]

export const groups = ['Comercial', 'Inteligência', 'Operações', 'Gestão'] as const
