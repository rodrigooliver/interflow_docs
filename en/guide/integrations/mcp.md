# MCP server

Connect Claude, Cursor, or another MCP client to Interflow with OAuth login. You do not need to create an API key.

::: tip Access
Server URL: `{API_URL}/mcp`  
Authorized connections: **Settings → MCP connections**
:::

> Changelog: [v2026.12.2](/en/changelog/2026/12/2026.12.2)

## Connect

1. In the MCP client, add a remote server with `https://v1.api.interflow.chat/mcp` (or your API URL + `/mcp`)
2. The client opens the Interflow login
3. Choose the organization and permissions
4. Customer and calendar read access is preselected; chats, CRM, tasks, finance, and the other modules are granted only if you allow them

The AI acts as the member who authorized it. Members without **View all appointments** see only their own calendar. Members who cannot see all customers only review their own funnel cards. Members who cannot see all chats only read and send in conversations they can already access.

If the connection already existed, authorize again to unlock chats, CRM, and the new modules.

## Permissions

| Permission | What it unlocks |
|------------|-----------------|
| Read customers / Read calendar | Customer search and calendar lookup |
| Create customers / Create and update appointments | Customer records and calendar changes |
| Read conversations | See the chat linked to an appointment and the messages used in funnel review |
| Send chat messages | Send text to scheduled customers, including creating a chat from the phone number |
| Review funnel and conversations | List funnels and review customers in a stage |
| Move customers in the funnel | Change the stage after review |
| Read / update tasks | Read, create, edit, and delete tasks |
| Read / update finance | Read accounts, transactions, and reports; writes need confirmation |
| Read / update channels | List channels and start, disconnect, or delete a connection |
| Read / update flows | List, create, and save a flow draft |
| Read / update agents | List, create, and edit AI agents |
| Read / invite members | Look up members and send an invite |
| Read / create deployments | Read and open a deployment request |

## Tools

| Tool | Purpose |
|------|---------|
| `get_current_user` | Show the connected member, role, `provider_id`, and whether they can see every appointment |
| `search_customers` / `get_customer` / `create_customer` | Search, read, and create customers |
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | List calendars and related records |
| `list_available_slots` | Compute free times. When none remain, returns `reason`: `sem_horario_configurado`, `dia_lotado`, or `agenda_fechada` |
| `list_appointments` / `get_appointment` | List and read appointments. Dates use `YYYY-MM-DD`, inclusive, in the schedule timezone. Supports `page`, `order`, and `mine` |
| `create_appointment` / `reschedule_appointment` | Create or reschedule. Outside working hours, continues only with `force=true`. The response says whether the customer was notified |
| `update_appointment_status` / `cancel_appointment` | Confirm, complete, mark no-show, or cancel, and report whether the customer was notified |
| `list_appointment_chats` | List scheduled customers, the linked chat, and whether a chat can be created from the phone. Period: `today`, `tomorrow`, `this_week`, `next_week`, or `start_date`/`end_date`. Default status: `scheduled` and `confirmed` |
| `list_whatsapp_channels` | List WhatsApp channels, including disconnected ones, with reconnect guidance |
| `send_appointment_message` | Send text to the appointment customer. Without a chat, pass `channel_id` and reuse an open chat for that number |
| `send_appointment_messages` | Preview and bulk-send. Without a chat, `channel_id` is required. Sends only with `confirm=true` |
| `list_funnels` | List CRM funnels and stages |
| `review_funnel_stage` | Review up to 10 customers in a stage, with clipped recent messages. Use `next_cursor` for the next batch |
| `move_funnel_customer` | Preview and move one customer. Moves only with `confirm=true` |
| `move_funnel_customers` | Preview and move up to 10 customers. Moves only with `confirm=true` |
| `list_customers` / `list_customer_fields` / `update_customer` | List customers and fields, and update the record |
| `list_tags` / `create_tag` / `add_customer_tag` | Organization tags and customer tag links |
| `list_inbox_chats` / `read_chat` / `send_chat_message` | Inbox, chat reading, and sending |
| `list_tasks` / `create_task` / `update_task` / `delete_task` | Tasks. Delete only with `confirm=true` |
| `finance_list_transactions` / `finance_create_transaction` | Finance. Writes need `confirm=true` |
| `list_channels` / `disconnect_channel` / `delete_channel` | Channels. Disconnect and delete need `confirm=true` |
| `list_flows` / `create_flow` / `save_flow_draft` | Flows. Writes need `confirm=true` |
| `list_ai_agents` / `create_ai_agent` / `update_ai_agent` | AI agents |
| `invite_member` / `send_member_invite` | Member invite. Sends only with `confirm=true` |
| `search_deployments` / `create_deployment` | Deployment requests |

Copilot business tools are published in this catalog. Screen tools such as `read_page` and `click_page` stay Copilot-only.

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
