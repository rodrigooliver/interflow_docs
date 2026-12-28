# Servidor MCP

Conecte Claude, Cursor ou outro cliente MCP à Interflow com login OAuth. Não é necessário gerar API Key.

::: tip Acesso
URL do servidor: `{API_URL}/mcp`  
Conexões autorizadas: **Configurações → Conexões MCP**
:::

> Changelog: [v2026.12.3](/changelog/2026/12/2026.12.3)

## Como conectar

1. No cliente MCP, adicione um servidor remoto com a URL `https://v1.api.interflow.chat/mcp` (ou a URL da sua API + `/mcp`)
2. O cliente abre o login da Interflow
3. Escolha a organização e as permissões
4. Leitura de clientes e agenda vem marcada; chats, CRM, tarefas, financeiro e os demais módulos só entram se você autorizar

A IA age como o membro que autorizou. Quem não tem **Ver todos os agendamentos** vê só a própria agenda. Quem não vê todos os clientes só revisa os seus no funil. Quem não vê todos os chats só lê e envia nas conversas a que já tem acesso.

Se a conexão já existia, autorize de novo para liberar chats, CRM e os novos módulos.

As tools de negócio do Copilot e do MCP saem do mesmo catálogo. Tools de tela, como `read_page` e `click_page`, continuam só no Copilot.

## Permissões

| Permissão | O que libera |
|-----------|----------------|
| Ler clientes / Ler agenda | Busca de clientes e consulta da agenda |
| Criar clientes / Criar e alterar agendamentos | Cadastro e mudanças na agenda |
| Ler conversas | Inbox, leitura de chat e mensagens da revisão de funil |
| Enviar mensagens nos chats | Mandar ou agendar texto, inclusive criando o chat pelo número |
| Revisar funil e conversas | Listar funis, revisar estágio e consultar a fila de varredura |
| Mover clientes no funil | Mudar o estágio depois da revisão |
| Ler / alterar tarefas | Consultar, criar, editar e excluir tarefas |
| Ler / alterar financeiro | Consultar caixas, lançamentos e relatórios; gravar só com confirmação |
| Ler / alterar canais | Listar canais e iniciar, desconectar ou excluir conexão |
| Ler / alterar fluxos | Listar, criar e gravar rascunho de fluxo |
| Ler / alterar agentes | Listar, criar e editar agentes de IA |
| Ler / convidar membros | Consultar membros e enviar convite |
| Ler / criar solicitações | Consultar e abrir solicitação de implantação |

## Ferramentas

Escritas sensíveis pedem prévia. A IA chama de novo com `confirm=true` só depois da confirmação.

### Conta, clientes e tags

| Ferramenta | O que faz |
|------------|-----------|
| `get_current_user` | Mostra o membro conectado, o papel, o `provider_id` e se vê toda a agenda |
| `search_customers` / `list_customers` / `get_customer` / `create_customer` / `update_customer` | Busca, lista, consulta, cria e atualiza cliente |
| `list_customer_fields` | Lista campos padrão e personalizados, com o valor atual |
| `list_tags` / `list_customer_tags` / `create_tag` / `update_tag` / `delete_tag` | Tags da organização. Exclusão só com `confirm=true` |
| `add_customer_tag` / `remove_customer_tag` | Liga ou remove tag do cliente |

### Agenda

| Ferramenta | O que faz |
|------------|-----------|
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | Lista agendas e cadastros |
| `list_available_slots` | Calcula horários livres. Sem vaga, devolve `reason`: `sem_horario_configurado`, `dia_lotado` ou `agenda_fechada` |
| `list_appointments` / `get_appointment` | Lista e consulta agendamentos. Datas em `YYYY-MM-DD`, inclusivas, no fuso da agenda. Aceita `page`, `order` e `mine` |
| `create_appointment` / `update_appointment` / `reschedule_appointment` | Cria, edita ou reagenda. Fora do expediente, só segue com `force=true`. A resposta diz se o cliente foi avisado |
| `update_appointment_status` / `cancel_appointment` / `delete_appointment` | Confirma, conclui, marca falta, cancela ou exclui. Exclusão só com `confirm=true` |

### Conversas

| Ferramenta | O que faz |
|------------|-----------|
| `list_inbox_chats` / `find_chats` / `list_customer_chats` | Lista a caixa, busca pelo nome e mostra chats do cliente |
| `read_chat` / `search_chat` | Lê ou pesquisa mensagens. Sem `limit`, devolve só o total |
| `send_chat_message` / `schedule_chat_message` | Envia agora ou agenda texto no chat |
| `list_appointment_chats` | Lista agendados, o chat vinculado e se dá para criar conversa pelo telefone |
| `list_whatsapp_channels` | Lista canais de WhatsApp, inclusive desconectados, com orientação para reconectar |
| `send_appointment_message` | Envia texto ao cliente do agendamento. Sem chat, pede `channel_id` |
| `send_appointment_messages` | Prévia e envio em lote. Sem chat, exige `channel_id`. Só dispara com `confirm=true` |

### CRM

| Ferramenta | O que faz |
|------------|-----------|
| `list_funnels` / `crm_search_customers` | Lista funis e busca cliente no funil |
| `review_funnel_stage` | Revisa até 10 clientes de um estágio, com mensagens recentes recortadas. Use `next_cursor` para o próximo lote |
| `move_funnel_customer` / `move_funnel_customers` | Prévia e movimento. Só move com `confirm=true` |
| `crm_open_stage_scan` / `crm_enqueue_stage_scan` | Consulta ou abre a fila de varredura. A abertura pede `confirm=true` |

### Tarefas, financeiro e operação

| Ferramenta | O que faz |
|------------|-----------|
| `list_task_projects` / `list_tasks` / `tasks_get` / `tasks_report` | Projetos, lista, ficha e relatório de tarefas |
| `create_task` / `update_task` / `delete_task` | Cria, edita ou exclui tarefa. Exclusão só com `confirm=true` |
| `finance_list_accounts` / `finance_list_transactions` / `finance_report` | Caixas, lançamentos e relatório |
| `finance_list_categories` / `finance_list_cost_centers` / `finance_list_payment_methods` / `finance_search_customers` | Cadastros usados no lançamento |
| `finance_create_transaction` / `finance_update_transaction` / `finance_post_transaction` / `finance_delete_transaction` | Grava, altera, baixa ou exclui. Só segue com `confirm=true` |
| `list_channels` / `prepare_channel` / `start_channel` / `waha_qr` / `waha_pairing_code` | Lista e inicia conexão de canal |
| `disconnect_channel` / `delete_channel` | Desconecta ou exclui. Só segue com `confirm=true` |
| `list_flows` / `get_flow` / `create_flow` / `save_flow_draft` | Lista, lê, cria e grava rascunho. Escritas pedem `confirm=true` |
| `list_ai_agents` / `list_agents` / `get_agent` / `list_flow_agents` | Lista e lê agentes de IA |
| `create_ai_agent` / `update_ai_agent` | Cria ou edita agente. Só grava com `confirm=true` |
| `find_org_member` / `list_invite_teams` / `list_member_inbox` / `explain_member_inbox` | Membros, equipes e caixa de outro usuário |
| `invite_member` / `send_member_invite` | Convite de membro. Só envia com `confirm=true` |
| `search_deployments` / `deployment_credits` / `quote_deployment` / `create_deployment` | Solicitações de implantação. A criação pede `confirm=true` |

## Mensagem para os agendados

Peça, por exemplo, para avisar os clientes de amanhã. A IA lista quem tem chat e quem ainda não tem, mostra a prévia e só envia depois da confirmação.

- Se já existir conversa aberta para o número, ela é reutilizada mesmo sem vínculo no agendamento
- Sem chat, a IA lista os canais de WhatsApp e pergunta por qual enviar
- Com o canal escolhido, o chat é criado pelo telefone do cliente
- No WhatsApp Oficial, texto livre depende da janela de 24h
- O período usa o fuso da agenda

## Revisão do funil

Peça para revisar quem está em um estágio. A IA lê um lote pequeno de conversas, sugere quem muda e só move depois da confirmação.

- Cada lote traz no máximo 10 clientes e até 30 mensagens recortadas
- A revisão não substitui a [varredura do Jev](/guide/crm/funnel-scan)
- Requisitos do estágio continuam valendo na hora de mover

## Segurança

- Login OAuth 2.1 com PKCE; a senha não vai para o cliente MCP
- Token fica só no header `Authorization: Bearer`
- Revogue o acesso em **Configurações → Conexões MCP**
- Trocar a senha também encerra as conexões MCP

## Relacionados

- [Agenda](/guide/schedule/)
- [Funis](/guide/crm/funnels)
- [Varredura de funil](/guide/crm/funnel-scan)
- [Chaves de API](/guide/integrations/api-keys)
