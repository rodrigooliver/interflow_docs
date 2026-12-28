# MCP server

Connect Claude, Cursor, or another MCP client to Interflow with OAuth login. You do not need to create an API key.

::: tip Access
Server URL: `{API_URL}/mcp`  
Authorized connections: **Settings → MCP connections**
:::

> Changelog: [v2026.12.3](/en/changelog/2026/12/2026.12.3)

## Connect

1. In the MCP client, add a remote server with `https://v1.api.interflow.chat/mcp` (or your API URL + `/mcp`)
2. The client opens the Interflow login
3. Choose the organization and permissions
4. Customer and calendar read access is preselected; chats, CRM, tasks, finance, and the other modules are granted only if you allow them

The AI acts as the member who authorized it. Members without **View all appointments** see only their own calendar. Members who cannot see all customers only review their own funnel cards. Members who cannot see all chats only read and send in conversations they can already access.

If the connection already existed, authorize again to unlock chats, CRM, and the new modules.

Copilot business tools and MCP tools come from the same catalog. Screen tools such as `read_page` and `click_page` stay Copilot-only.

## Permissions

| Permission | What it unlocks |
|------------|-----------------|
| Read customers / Read calendar | Customer search and calendar lookup |
| Create customers / Create and update appointments | Customer records and calendar changes |
| Read conversations | Inbox, chat reading, and funnel review messages |
| Send chat messages | Send or schedule text, including creating a chat from the phone number |
| Review funnel and conversations | List funnels, review a stage, and check the scan queue |
| Move customers in the funnel | Change the stage after review |
| Read / update tasks | Read, create, edit, and delete tasks |
| Read / update finance | Read accounts, transactions, and reports; writes need confirmation |
| Read / update channels | List channels and start, disconnect, or delete a connection |
| Read / update flows | List, create, and save a flow draft |
| Read / update agents | List, create, and edit AI agents |
| Read / invite members | Look up members and send an invite |
| Read / create deployments | Read and open a deployment request |

## Tools

Sensitive writes return a preview. The AI calls again with `confirm=true` only after confirmation.

### Account, customers, and tags

| Tool | Purpose |
|------|---------|
| `get_current_user` | Show the connected member, role, `provider_id`, and whether they can see every appointment |
| `search_customers` / `list_customers` / `get_customer` / `create_customer` / `update_customer` | Search, list, read, create, and update customers |
| `list_customer_fields` | List standard and custom fields with current values |
| `list_tags` / `list_customer_tags` / `create_tag` / `update_tag` / `delete_tag` | Organization tags. Delete only with `confirm=true` |
| `add_customer_tag` / `remove_customer_tag` | Attach or remove a customer tag |

### Calendar

| Tool | Purpose |
|------|---------|
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | List calendars and related records |
| `list_available_slots` | Compute free times. When none remain, returns `reason`: `sem_horario_configurado`, `dia_lotado`, or `agenda_fechada` |
| `list_appointments` / `get_appointment` | List and read appointments. Dates use `YYYY-MM-DD`, inclusive, in the schedule timezone. Supports `page`, `order`, and `mine` |
| `create_appointment` / `update_appointment` / `reschedule_appointment` | Create, edit, or reschedule. Outside working hours, continues only with `force=true`. The response says whether the customer was notified |
| `update_appointment_status` / `cancel_appointment` / `delete_appointment` | Confirm, complete, mark no-show, cancel, or delete. Delete only with `confirm=true` |

### Conversations

| Tool | Purpose |
|------|---------|
| `list_inbox_chats` / `find_chats` / `list_customer_chats` | List the inbox, search by name, and show a customer's chats |
| `read_chat` / `search_chat` | Read or search messages. Without `limit`, returns only the total |
| `send_chat_message` / `schedule_chat_message` | Send now or schedule text in a chat |
| `list_appointment_chats` | List scheduled customers, the linked chat, and whether a chat can be created from the phone |
| `list_whatsapp_channels` | List WhatsApp channels, including disconnected ones, with reconnect guidance |
| `send_appointment_message` | Send text to the appointment customer. Without a chat, pass `channel_id` |
| `send_appointment_messages` | Preview and bulk-send. Without a chat, `channel_id` is required. Sends only with `confirm=true` |

### CRM

| Tool | Purpose |
|------|---------|
| `list_funnels` / `crm_search_customers` | List funnels and search funnel customers |
| `review_funnel_stage` | Review up to 10 customers in a stage, with clipped recent messages. Use `next_cursor` for the next batch |
| `move_funnel_customer` / `move_funnel_customers` | Preview and move. Moves only with `confirm=true` |
| `crm_open_stage_scan` / `crm_enqueue_stage_scan` | Check or open the scan queue. Opening needs `confirm=true` |

### Tasks, finance, and operations

| Tool | Purpose |
|------|---------|
| `list_task_projects` / `list_tasks` / `tasks_get` / `tasks_report` | Task projects, list, record, and report |
| `create_task` / `update_task` / `delete_task` | Create, edit, or delete a task. Delete only with `confirm=true` |
| `finance_list_accounts` / `finance_list_transactions` / `finance_report` | Accounts, transactions, and report |
| `finance_list_categories` / `finance_list_cost_centers` / `finance_list_payment_methods` / `finance_search_customers` | Records used on a transaction |
| `finance_create_transaction` / `finance_update_transaction` / `finance_post_transaction` / `finance_delete_transaction` | Create, update, settle, or delete. Continues only with `confirm=true` |
| `list_channels` / `prepare_channel` / `start_channel` / `waha_qr` / `waha_pairing_code` | List and start a channel connection |
| `disconnect_channel` / `delete_channel` | Disconnect or delete. Continues only with `confirm=true` |
| `list_flows` / `get_flow` / `create_flow` / `save_flow_draft` | List, read, create, and save a draft. Writes need `confirm=true` |
| `list_ai_agents` / `list_agents` / `get_agent` / `list_flow_agents` | List and read AI agents |
| `create_ai_agent` / `update_ai_agent` | Create or edit an agent. Saves only with `confirm=true` |
| `find_org_member` / `list_invite_teams` / `list_member_inbox` / `explain_member_inbox` | Members, teams, and another user's inbox |
| `invite_member` / `send_member_invite` | Member invite. Sends only with `confirm=true` |
| `search_deployments` / `deployment_credits` / `quote_deployment` / `create_deployment` | Deployment requests. Creation needs `confirm=true` |

## Message scheduled customers

Ask, for example, to notify tomorrow's customers. The AI lists who has a chat and who does not, shows a preview, and sends only after confirmation.

- An open conversation for that number is reused even when it is not linked to the appointment
- Without a chat, the AI lists WhatsApp channels and asks which one to use
- After the channel is chosen, the chat is created from the customer phone
- Official WhatsApp free text depends on the 24-hour window
- The period uses the calendar timezone

## Funnel review

Ask to review everyone in a stage. The AI reads a small batch of conversations, suggests who should move, and changes the stage only after confirmation.

- Each batch returns at most 10 customers and up to 30 clipped messages
- Review does not replace the [Jev scan](/en/guide/crm/funnel-scan)
- Stage entry requirements still apply when moving

## Security

- OAuth 2.1 login with PKCE; the password is never sent to the MCP client
- The token is sent only in the `Authorization: Bearer` header
- Revoke access in **Settings → MCP connections**
- Changing the password also ends MCP connections

## Related

- [Calendar](/en/guide/schedule/)
- [Funnels](/en/guide/crm/funnels)
- [Funnel scan](/en/guide/crm/funnel-scan)
- [API Keys](/en/guide/integrations/api-keys)
