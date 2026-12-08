# AUTOSELL AI — relatório da fundação, parte 1 de 3

## Escopo e estado de entrega

Esta entrega implementa uma base executável de frontend e uma função real de autorização. Não conclui integralmente o Prompt 01. As partes seguintes dependem de autorização do proprietário.

A leitura atual lista somente index.html, README.md e o workflow existente. A página IPTV e o workflow foram preservados. O AUTOSELL possui entrada separada em /autosell.html. Os arquivos mencionados no histórico anterior não aparecem na árvore atual.

## 1. Arquitetura implementada

- React 18, TypeScript, Vite, Tailwind e TanStack Router com rotas em arquivos.
- Design system com as cores oficiais, cartões, botões, avisos, estados de erro e formulários responsivos.
- Supabase Auth para login, recuperação PKCE, atualização de senha, renovação de sessão e logout.
- Edge Function admin-access para validar o JWT via getUser e autorizar exclusivamente o UUID configurado no backend.
- Não existem consultas a tabelas, credenciais de provedores, armazenamento comercial em localStorage ou operações comerciais simuladas.
- O armazenamento de sessão é o padrão do SDK Supabase Auth; isso não constitui banco comercial.
- Hash routing evita regras especiais de servidor e preserva a entrada IPTV. O retorno de recuperação usa query string, deixando o fragmento livre para o roteador.

## 2. Organização dos arquivos

- autosell.html: entrada do novo aplicativo; index.html continua sendo a página anterior.
- src/main.tsx e src/router.tsx: inicialização, providers e roteamento.
- src/routes/: login, recuperação, layout privado, dashboard e rota parametrizada dos módulos.
- src/components/ui/: componentes básicos do design system.
- src/components/app-shell.tsx: navegação horizontal, pesquisa de áreas, perfil e saída.
- src/features/auth/: autenticação, bloqueio de acesso e apresentação dos formulários.
- src/features/dashboard/: indicadores indisponíveis e estados vazios explícitos.
- src/features/modules/: estruturas dos módulos e catálogo pesquisável de provedores previstos.
- src/lib/: cliente Supabase e definições de navegação.
- supabase/functions/admin-access/index.ts: autorização administrativa no backend.

routeTree.gen.ts não foi escrito manualmente. O plugin do TanStack o gera em npm run dev e npm run build. O build executa o Vite antes da checagem TypeScript para que a árvore esteja disponível.

## 3. Banco e migrations

Nenhuma tabela foi criada nesta entrega. Nenhuma migration foi escrita ou executada.

A leitura não trouxe esquema aplicado nem SQL versionado. Não é possível avaliar colisões e dependências de tabelas existentes a partir do HTML. A próxima parte da fundação deverá avaliar esse contexto antes de adicionar as nove tabelas solicitadas, constraints, índices, políticas e auditoria. Não há afirmação de que o aplicativo não possua banco.

## 4. Segurança implementada e limites

- Não existe formulário de cadastro.
- Não há senha fixa, chave privilegiada ou verificação manual de senha.
- A função valida o usuário com Supabase Auth, não apenas decodifica o JWT.
- A identificação do administrador vem de AUTOSELL_ADMIN_USER_ID, configurado no backend; não usa user_metadata editável pelo usuário.
- Origem permitida explícita, respostas sem cache e falha fechada quando faltar configuração.
- O conteúdo interno só é montado depois da autorização. Sem sessão, abre o login; conta não autorizada não recebe a área interna.
- O bloqueio visual não substitui RLS. Quando houver tabelas privadas, todas deverão ter RLS e cada endpoint de dados deverá validar a autorização novamente.
- Nenhum segredo ou JWT é escrito em logs por esta função.
- Não foram criados buckets públicos nem rotas de upload. Storage permanece pendente.
- A confirmação de autorização não significa que banco, integrações ou automações estejam saudáveis.
- Não foi implementado sistema de auditoria persistente nesta parte.

## 5. Rotas

URLs com prefixo /autosell.html#:

- /login
- /recuperar-senha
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

Os módulos compartilham uma rota parametrizada e são validados contra o catálogo de áreas. Endereços desconhecidos apresentam estado de página não encontrada. Todas as áreas comerciais ficam sob o layout privado.

## 6. Funcionalidades implementadas em código

- Login por e-mail e senha via signInWithPassword.
- Recuperação por e-mail e alteração de senha via Supabase Auth.
- Logout com tratamento de falha.
- Autorização remota e bloqueio por ausência de permissão.
- Pesquisa de navegação e menus agrupados.
- Catálogo de integrações previstas com pesquisa e filtro de categoria.
- Detalhes expansíveis que explicam a configuração ainda indisponível.
- Seleção do período visual do dashboard e nova verificação real da autorização.
- Estados sem dados, loading e mensagens de erro sem detalhes sensíveis.

O catálogo de provedores é conteúdo de planejamento, não lista de conexões persistidas. As iniciais são identificadores tipográficos, não logotipos oficiais. Não há botão de conexão ou salvamento sem implementação.

## 7. Pendências dentro do Prompt 01

Parte 2: avaliar o esquema existente, versionar a persistência administrativa, RLS, auditoria, preferências, registro de integrações e arquitetura segura de Storage e processamento em nuvem.

Parte 3: ligar dashboard e monitoramento às fontes reais disponíveis, completar tabelas pesquisáveis com ordenação e paginação, notificações persistentes, formulários administrativos com modais e confirmações e executar a validação integrada.

Indicadores financeiros, campanhas e produtos não possuem fontes nesta entrega. Por isso mostram “—” e não zeros que poderiam ser confundidos com consulta bem-sucedida. Não existem gráficos com séries artificiais. O botão de verificação consulta apenas a autorização e está identificado dessa forma.

Agentes, conectores externos, publicação de mensagens, filas operacionais e operações financeiras futuras não foram implementados. Não devem ser iniciados automaticamente na continuação da fundação.

## 8. Configurações de ativação

1. Instalar as dependências e gerar o lockfile pelo gerenciador adotado no projeto. Não foi inventado um lockfile sem resolução de dependências.
2. Configurar VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY com a URL HTTPS e a chave pública do Supabase. Nunca utilizar service_role no frontend.
3. No Supabase Auth, desabilitar novos cadastros públicos. A ausência de formulário não desabilita o endpoint de cadastro do serviço.
4. Provisionar a conta administrativa por convite ou procedimento administrativo seguro no Supabase Auth. Confirmar o e-mail e copiar o UUID dessa conta para a configuração do backend, sem colocá-lo no código do navegador.
5. Definir os secrets da função: AUTOSELL_ADMIN_USER_ID com o UUID autorizado e AUTOSELL_APP_ORIGIN com a origem exata, sem caminho e sem barra final, por exemplo https://seu-dominio.com. SUPABASE_URL e SUPABASE_ANON_KEY devem estar disponíveis no ambiente da função. Nenhuma service_role é necessária para esta função.
6. Publicar admin-access no projeto Supabase correspondente. A função sempre verifica o token por getUser; não remover essa validação.
7. Configurar Site URL e a allowlist de redirecionamentos do Supabase Auth com a URL exata do aplicativo e o retorno /autosell.html?recovery=1 no domínio utilizado. Usar allowlist restrita em produção.
8. Configurar entrega de e-mail e política de senha no Supabase Auth. A interface exige 12 caracteres na troca; o backend deve ter política compatível ou mais restritiva.
9. Publicar a saída dist gerada pelo build. Hospedar apenas os fontes não compila React/TypeScript. A página anterior permanece na raiz e o novo aplicativo em /autosell.html.
10. Para desenvolvimento, abrir /autosell.html no servidor Vite e configurar a origem local correspondente na função de um projeto de desenvolvimento separado.

A recuperação PKCE deve ser iniciada e concluída no mesmo navegador. Links expirados ou sem sessão válida exibem orientação para nova solicitação. A confirmação por e-mail não revela se uma conta existe.

## 9. Testes e evidências

Não foram executados terminal, build, testes automatizados, login, consultas ao banco, publicação de função ou migrations nesta leitura. Não há resultados de execução a declarar.

Roteiro de aceitação após configuração:

- Executar npm run build e confirmar geração automática das rotas e checagem TypeScript.
- Confirmar abertura de /autosell.html e preservação da página anterior.
- Sem variáveis de ambiente, confirmar aviso de configuração e formulário bloqueado.
- Sem sessão, abrir cada URL privada e confirmar redirecionamento ao login.
- Com credenciais inválidas, confirmar mensagem genérica e ausência de acesso.
- Com conta autenticada diferente do UUID autorizado, confirmar bloqueio.
- Com administrador, confirmar resposta real da função e liberação do layout.
- Remover a configuração da função ou interromper sua disponibilidade e confirmar bloqueio, não fallback autorizado.
- Confirmar logout e impossibilidade de reabrir uma área interna sem login.
- Solicitar recuperação, testar link válido, expirado e aberto em outro navegador; confirmar nova senha e encerramento da sessão.
- Testar chamadas diretas à função sem JWT, com JWT inválido e origem não permitida.
- Confirmar cadastro público desabilitado no próprio Supabase Auth.
- Conferir telas em celular, tablet e desktop, teclado, foco e menus.
- Conferir console e rede sem tokens em logs, sem service_role no bundle e sem consultas comerciais fictícias.
- Confirmar que períodos não criam valores e que catálogo de integrações não declara conexão.
- Testes de persistência, RLS, filas e Storage ficam pendentes da implementação correspondente.

## 10. Referência visual

Aplicada a paleta e a linguagem visual descritas no pedido. A imagem histórica mencionada não aparece na árvore atual e não foi substituída por fotografia ou logotipo de banco de imagens.

## 11. Limite desta entrega

A base não deve ser descrita como plataforma comercial concluída. Ativação da autenticação depende das configurações acima. A continuação permanece dentro da primeira etapa solicitada e requer autorização do proprietário.
