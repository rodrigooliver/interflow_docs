# Servidor MCP

Conecte Claude, Cursor ou outro cliente MCP à Interflow com login OAuth. Não é necessário gerar API Key.

::: tip Acesso
URL do servidor: `{API_URL}/mcp`  
Conexões autorizadas: **Configurações → Conexões MCP**
:::

> Changelog: [v2026.12.2](/changelog/2026/12/2026.12.2)

## Como conectar

1. No cliente MCP, adicione um servidor remoto com a URL `https://v1.api.interflow.chat/mcp` (ou a URL da sua API + `/mcp`)
2. O cliente abre o login da Interflow
3. Escolha a organização e as permissões
4. Leitura de clientes e agenda vem marcada; chats, CRM, tarefas, financeiro e os demais módulos só entram se você autorizar

A IA age como o membro que autorizou. Quem não tem **Ver todos os agendamentos** vê só a própria agenda. Quem não vê todos os clientes só revisa os seus no funil. Quem não vê todos os chats só lê e envia nas conversas a que já tem acesso.

Se a conexão já existia, autorize de novo para liberar chats, CRM e os novos módulos.

## Permissões

| Permissão | O que libera |
|-----------|----------------|
| Ler clientes / Ler agenda | Busca de clientes e consulta da agenda |
| Criar clientes / Criar e alterar agendamentos | Cadastro e mudanças na agenda |
| Ler conversas | Ver o chat vinculado ao agendamento e as mensagens da revisão de funil |
| Enviar mensagens nos chats | Mandar texto para os agendados, inclusive criando o chat pelo número |
| Revisar funil e conversas | Listar funis e revisar clientes de um estágio |
| Mover clientes no funil | Mudar o estágio depois da revisão |
| Ler / alterar tarefas | Consultar, criar, editar e excluir tarefas |
| Ler / alterar financeiro | Consultar caixas, lançamentos e relatórios; gravar só com confirmação |
| Ler / alterar canais | Listar canais e iniciar, desconectar ou excluir conexão |
| Ler / alterar fluxos | Listar, criar e gravar rascunho de fluxo |
| Ler / alterar agentes | Listar, criar e editar agentes de IA |
| Ler / convidar membros | Consultar membros e enviar convite |
| Ler / criar solicitações | Consultar e abrir solicitação de implantação |

## Ferramentas

| Ferramenta | O que faz |
|------------|-----------|
| `get_current_user` | Mostra o membro conectado, o papel, o `provider_id` e se vê toda a agenda |
| `search_customers` / `get_customer` / `create_customer` | Busca, consulta e cria cliente |
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | Lista agendas e cadastros |
| `list_available_slots` | Calcula horários livres. Sem vaga, devolve `reason`: `sem_horario_configurado`, `dia_lotado` ou `agenda_fechada` |
| `list_appointments` / `get_appointment` | Lista e consulta agendamentos. Datas em `YYYY-MM-DD`, inclusivas, no fuso da agenda. Aceita `page`, `order` e `mine` |
| `create_appointment` / `reschedule_appointment` | Cria ou reagenda. Fora do expediente, só segue com `force=true`. A resposta diz se o cliente foi avisado |
| `update_appointment_status` / `cancel_appointment` | Confirma, conclui, marca falta ou cancela, e informa se o cliente foi avisado |
| `list_appointment_chats` | Lista agendados, o chat vinculado e se dá para criar conversa pelo telefone. Período: `today`, `tomorrow`, `this_week`, `next_week`, ou `start_date`/`end_date`. Status padrão: `scheduled` e `confirmed` |
| `list_whatsapp_channels` | Lista canais de WhatsApp, inclusive desconectados, com orientação para reconectar |
| `send_appointment_message` | Envia texto ao cliente do agendamento. Sem chat, pede `channel_id` e reutiliza conversa aberta do número |
| `send_appointment_messages` | Prévia e envio em lote. Sem chat, exige `channel_id`. Só dispara com `confirm=true` |
| `list_funnels` | Lista funis e estágios do CRM |
| `review_funnel_stage` | Revisa até 10 clientes de um estágio, com mensagens recentes recortadas. Use `next_cursor` para o próximo lote |
| `move_funnel_customer` | Prévia e movimento de um cliente. Só move com `confirm=true` |
| `move_funnel_customers` | Prévia e movimento em lote de até 10 clientes. Só move com `confirm=true` |
| `list_customers` / `list_customer_fields` / `update_customer` | Lista clientes, campos e atualiza a ficha |
| `list_tags` / `create_tag` / `add_customer_tag` | Tags da organização e vínculo com o cliente |
| `list_inbox_chats` / `read_chat` / `send_chat_message` | Caixa de entrada, leitura e envio no chat |
| `list_tasks` / `create_task` / `update_task` / `delete_task` | Tarefas. Exclusão só com `confirm=true` |
| `finance_list_transactions` / `finance_create_transaction` | Financeiro. Escritas pedem `confirm=true` |
| `list_channels` / `disconnect_channel` / `delete_channel` | Canais. Desconectar e excluir pedem `confirm=true` |
| `list_flows` / `create_flow` / `save_flow_draft` | Fluxos. Escritas pedem `confirm=true` |
| `list_ai_agents` / `create_ai_agent` / `update_ai_agent` | Agentes de IA |
| `invite_member` / `send_member_invite` | Convite de membro. Só envia com `confirm=true` |
| `search_deployments` / `create_deployment` | Solicitações de implantação |

As tools de negócio do Copilot entram neste catálogo. Tools de tela, como `read_page` e `click_page`, continuam só no Copilot.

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
