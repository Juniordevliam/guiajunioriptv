# AUTOSELL AI — Fundação, entrega parcial 1 de 3

## Situação desta entrega

Esta entrega inicia a primeira etapa solicitada; não a declara concluída. A continuação deve ser autorizada pelo proprietário. Nenhuma integração comercial, agente ou automação foi implementada ou simulada.

A árvore recebida continha somente index.html, README.md e um workflow. index.html e README.md continham a página IPTV. Ambos foram preservados, assim como o workflow. A imagem anexada mostra uma escolha de armazenamento de perfil, não um dashboard; a identidade implementada segue a paleta descrita no pedido.

## 1. Arquitetura implementada

- React 19, TypeScript, Vite e Tailwind.
- TanStack Router com rotas em src/routes e geração automática da árvore pelo plugin. Não editar routeTree.gen.ts manualmente.
- Entrada independente em /autosell.html. O build mantém também a página anterior em /index.html.
- Histórico por hash: /autosell.html#/login e /autosell.html#/. Não é necessário fallback de rotas no servidor estático.
- Componentes reutilizáveis para botões, cards, modais, layout e tratamento de erro.
- Supabase Auth com e-mail/senha, recuperação PKCE, alteração de senha, restauração de sessão, renovação de token e logout.
- Sessão armazenada em sessionStorage, sem armazenamento local de dados comerciais. O fluxo PKCE deve ser concluído no navegador/aba em que foi iniciado.
- Edge Function admin-access: valida o token via getUser e compara o UUID confirmado com uma configuração exclusiva do backend.
- O frontend só renderiza áreas internas depois da resposta positiva do backend. A decisão é vinculada ao token atual; troca de sessão exige nova validação.

## 2. Arquivos e componentes

- Infraestrutura: package.json, tsconfig.json, vite.config.ts, tailwind.config.js, postcss.config.js, .gitignore e .env.example.
- Entrada: autosell.html, src/main.tsx, src/router.tsx e src/styles.css.
- UI: src/components/ui/button.tsx, card.tsx e modal.tsx.
- Layout e erros: src/components/app-shell.tsx e app-error-boundary.tsx.
- Autenticação: src/lib/supabase.ts e src/features/auth/*.
- Navegação modular: src/features/modules/catalog.ts.
- Rotas: src/routes/__root.tsx, login.tsx, index.tsx e $module.tsx.
- Backend: supabase/functions/admin-access/index.ts.

## 3. Tabelas e migrations

Nenhuma tabela foi criada nesta entrega. Nenhuma migration foi escrita ou executada. Não foi consultado o esquema aplicado do banco. Os arquivos recebidos não continham SQL versionado.

Permanecem pendentes admin_profiles, user_preferences, integrations, integration_logs, system_settings, activity_logs, automation_jobs, automation_logs e notification_logs, com relacionamentos, constraints, índices e políticas RLS. A próxima entrega deve avaliar o esquema existente antes de propor alterações. Não se deve considerar uma migration aplicada apenas porque ela foi versionada.

Não há consultas a tabelas, credenciais de serviço no frontend ou substitutos em memória/localStorage para registros persistentes. O estado React é usado apenas para controles de interface e autenticação.

## 4. Segurança implementada e limites

- Não existe formulário ou chamada signUp.
- É obrigatório desabilitar cadastro público no Supabase Auth; ocultar um formulário não desativa a API de cadastro.
- A autorização administrativa não usa user_metadata, e-mail fixo nem valores enviados pelo navegador.
- Apenas o UUID configurado em AUTOSELL_ADMIN_USER_ID e com e-mail confirmado recebe autorização positiva.
- A função falha de forma fechada quando suas configurações faltam.
- CORS permite somente a origem configurada. CORS não substitui a validação do usuário.
- Não são registrados tokens, senhas ou respostas brutas de provedores em logs.
- A função usa a chave pública no servidor e não precisa de service_role.
- O cliente rejeita chaves sb_secret e JWT com role diferente de anon. Isso é proteção contra configuração incorreta, não substitui a revisão do bundle.
- Futuras funções precisam validar autenticação e autorização em cada operação. Um resultado anterior de admin-access não é uma autorização reutilizável para outros endpoints.
- A proteção de rotas não substitui RLS. Nenhuma tabela privada deve ser exposta antes da implementação de RLS e dos testes de isolamento.
- Storage privado, limites de consumo, auditoria persistente e política de expiração de sessões ainda estão pendentes.
- Não há worker, cron, timer comercial ou integração externa. Renovação de sessão não executa operações comerciais.

## 5. Rotas disponíveis

Todas as rotas abaixo são relativas ao hash de /autosell.html. Somente /login é pública.

- / — Visão Geral
- /produtos
- /mineracao
- /afiliados
- /dropshipping
- /inteligencia-artificial
- /divulgacao
- /telegram-whatsapp
- /campanhas
- /automacoes
- /monitoramento
- /financeiro
- /relatorios
- /integracoes
- /configuracoes

Os 14 módulos usam uma rota dinâmica com catálogo fechado de slugs e conteúdo específico. Slugs desconhecidos exibem estado de página não encontrada. Os módulos são estruturas informativas, não implementações operacionais.

## 6. Comportamentos implementados

Dependem de implantação e configuração para serem usados:

- Login real pelo Supabase, sem verificação manual de senha.
- Recuperação por e-mail e troca de senha da sessão autorizada pelo Auth.
- Rejeição de usuários não autorizados pelo backend.
- Navegação horizontal agrupada e pesquisa de módulos, sem consulta fictícia a registros.
- Modal informativo de notificações e confirmação de logout.
- Revalidação real do acesso pelo botão Verificar acesso.
- Estados de carregamento, indisponibilidade e erro.
- Dashboard com traços para indicadores indisponíveis. Não mostra zero como se uma consulta tivesse sido concluída.
- Seletor de período mantém apenas o estado visual; isso está explicitamente informado na página. Não dispara uma consulta inexistente.
- Tabela com as colunas solicitadas e aviso de fonte ainda não habilitada.

O indicador verde refere-se somente à validação de acesso. Não declara disponibilidade de banco, marketplaces, workers ou provedores.

## 7. Configuração e implantação

### Aplicação

1. Instalar as dependências declaradas no package.json com npm install. Versionar o lockfile produzido após revisão.
2. Copiar .env.example para .env.local e preencher VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY com a URL e a chave pública do projeto escolhido.
3. Nunca colocar service_role, sb_secret, tokens de bots ou chaves de IA em variáveis VITE_*.
4. Executar npm run dev para desenvolvimento. A entrada é /autosell.html.
5. Executar npm run build. O Vite gera a árvore de rotas antes da checagem TypeScript. Publicar dist em hospedagem estática com HTTPS.
6. A página IPTV permanece na raiz. Tornar AUTOSELL AI a página inicial deve ser uma mudança expressamente autorizada para não remover o comportamento existente.

### Supabase Auth e administrador

1. Usar um projeto Supabase sob controle do proprietário. Antes de aplicar futuras migrations, avaliar objetos e políticas existentes.
2. Desabilitar novas inscrições públicas nas configurações de Auth. Manter o provedor de e-mail/senha habilitado.
3. Configurar SMTP de produção, remetente e limites de envio. Não assumir que o envio de e-mails está operacional apenas porque o frontend existe.
4. Provisionar o único administrador pela área administrativa de usuários do Supabase ou por procedimento servidor usando a Admin API. Confirmar o e-mail de forma controlada. Não adicionar credenciais ao código ou a arquivos versionados.
5. Configurar uma senha inicial aleatória por canal seguro ou usar o fluxo de recuperação após provisionar a conta. Nunca compartilhar a senha em commits ou documentos.
6. Copiar o UUID desse usuário para o segredo AUTOSELL_ADMIN_USER_ID da Edge Function. O UUID não é escolhido pelo cliente.
7. Configurar a Site URL e a lista de URLs de redirecionamento permitidas para a origem real, incluindo a entrada /autosell.html?recovery=1 usada na recuperação. Conferir a correspondência do fragmento #/login nas regras do projeto e testar com um e-mail real.
8. Abrir o link de recuperação no mesmo navegador/aba que iniciou o fluxo PKCE. Caso expire ou o verificador não esteja disponível, solicitar um novo link.

### Edge Function

1. Publicar supabase/functions/admin-access no projeto escolhido, por Supabase CLI ou pipeline controlado.
2. Definir AUTOSELL_ALLOWED_ORIGIN com a origem exata da aplicação, sem caminho e sem barra final. Exemplo de desenvolvimento: http://localhost:5173. Usar a origem HTTPS real em produção.
3. Definir AUTOSELL_ADMIN_USER_ID com o UUID provisionado. SUPABASE_URL e SUPABASE_ANON_KEY são configurações disponibilizadas pelo ambiente Supabase; confirmar sua presença.
4. A função valida o bearer token diretamente via getUser. Se o gateway do projeto não aceitar o formato de JWT utilizado, publicá-la com verificação de gateway desativada usando a opção --no-verify-jwt, mantendo obrigatoriamente a validação interna deste código. Essa opção não transforma o endpoint em acesso anônimo: POST sem token continua retornando 401.
5. Não definir autorização por parâmetros de URL, body ou user_metadata.

Essas instruções não indicam que qualquer publicação, configuração ou comando foi executado.

## 8. Pendências para completar a primeira etapa solicitada

### Parte 2 — Persistência e segurança de dados

- Avaliar o esquema real e versionar as nove tabelas iniciais sem duplicação.
- Implementar admin_profiles, preferências, políticas RLS e procedimento administrativo transacional.
- Integrar autorização de banco e backend com a mesma identidade administrativa.
- Implementar auditoria sanitizada, notificações persistentes e Storage privado para avatar.
- Criar o registro administrativo de integrações, sem aceitar segredos no frontend e sem declarar conexões validadas.

### Parte 3 — Consolidação da fundação e aceitação

- Completar a interface de integrações com categorias, identidade dos serviços, configuração administrativa, sincronização e erros reais.
- Ligar monitoramento e dashboard às fontes persistentes previstas, distinguindo fonte vazia de fonte indisponível.
- Implementar pesquisa, filtros, paginação e ordenação nas coleções reais.
- Formalizar contratos dos workers em nuvem, sem executar agentes ou integrações futuras nesta etapa.
- Concluir requisitos de AI Control Center, divulgação e financeiro apenas no nível estrutural autorizado.
- Executar e registrar testes de build, autenticação, recuperação, bloqueio, persistência, RLS, responsividade e segurança.

Nenhuma dessas partes deve avançar sem autorização do proprietário.

## 9. Testes e critérios de aceitação

Nenhum comando, build, teste de navegador ou consulta ao banco foi executado nesta leitura. Todos os itens abaixo estão NÃO EXECUTADOS:

- npm install e npm run build, incluindo geração de rotas e TypeScript.
- Carregamento do frontend em desktop, tablet e celular.
- Conexão com Supabase e publicação de admin-access.
- Login correto e incorreto; conta sem autorização; usuário sem e-mail confirmado.
- Requisição sem token, token inválido e origem não autorizada.
- Função sem segredo configurado: deve retornar indisponibilidade e bloquear o painel.
- Expiração/renovação de sessão e troca de usuário: nenhum painel deve ser mostrado com autorização de outro token.
- Logout e tentativa de reabrir rota interna.
- Recuperação PKCE, link expirado, confirmação de senha e validações.
- Rotas diretas por hash, busca de módulos, diálogos via teclado e navegação responsiva.
- Dashboard sem configuração, sem backend publicado e com autorização válida, sem dados fictícios.
- Console e inspeção do bundle para ausência de segredos.
- Preservação do site anterior e do workflow.
- Persistência e RLS: dependem da próxima implementação; não há tabelas desta entrega para validar.

## 10. Problemas e decisões registradas

- A base original era uma página HTML, não uma aplicação React. Foi criada uma entrada de aplicação sem apagar o site existente.
- O esquema aplicado não foi consultado e não havia migrations entre os conteúdos fornecidos. Não foram feitas suposições sobre tabelas existentes.
- A imagem recebida não contém a referência visual de dashboard mencionada no pedido.
- As credenciais públicas, origem final, SMTP, usuário administrador e publicação da função dependem da configuração do projeto pelo proprietário.
- Esta entrega não habilita cadastro público, execução de agentes, publicação de mensagens, vendas, mineração ou cobrança.
