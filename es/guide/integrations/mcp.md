# Servidor MCP

Conecte Claude, Cursor u otro cliente MCP a Interflow con inicio de sesión OAuth. No hace falta generar una API Key.

::: tip Acceso
URL del servidor: `{API_URL}/mcp`  
Conexiones autorizadas: **Configuración → Conexiones MCP**
:::

> Changelog: [v2026.12.3](/es/changelog/2026/12/2026.12.3)

## Cómo conectar

1. En el cliente MCP, agregue un servidor remoto con `https://v1.api.interflow.chat/mcp` (o la URL de su API + `/mcp`)
2. El cliente abre el inicio de sesión de Interflow
3. Elija la organización y los permisos
4. La lectura de clientes y agenda viene marcada; chats, CRM, tareas, finanzas y los demás módulos solo entran si usted los autoriza

La IA actúa como el miembro que autorizó. Quien no tiene **Ver todos los agendamientos** ve solo su propia agenda. Quien no ve todos los clientes solo revisa los suyos en el embudo. Quien no ve todos los chats solo lee y envía en las conversaciones a las que ya tiene acceso.

Si la conexión ya existía, autorice de nuevo para liberar chats, CRM y los nuevos módulos.

Las tools de negocio del Copilot y del MCP salen del mismo catálogo. Las tools de pantalla, como `read_page` y `click_page`, siguen solo en el Copilot.

## Permisos

| Permiso | Qué libera |
|---------|------------|
| Leer clientes / Leer agenda | Búsqueda de clientes y consulta de la agenda |
| Crear clientes / Crear y modificar citas | Alta de clientes y cambios en la agenda |
| Leer conversaciones | Bandeja, lectura de chat y mensajes de la revisión del embudo |
| Enviar mensajes en los chats | Enviar o programar texto, incluso creando el chat por el número |
| Revisar embudo y conversaciones | Listar embudos, revisar una etapa y consultar la cola de barrido |
| Mover clientes en el embudo | Cambiar la etapa después de la revisión |
| Leer / modificar tareas | Consultar, crear, editar y eliminar tareas |
| Leer / modificar finanzas | Consultar cajas, lanzamientos e informes; la escritura pide confirmación |
| Leer / modificar canales | Listar canales e iniciar, desconectar o eliminar una conexión |
| Leer / modificar flujos | Listar, crear y guardar el borrador de un flujo |
| Leer / modificar agentes | Listar, crear y editar agentes de IA |
| Leer / invitar miembros | Consultar miembros y enviar invitación |
| Leer / crear solicitudes | Consultar y abrir una solicitud de implantación |

## Herramientas

Las escrituras sensibles devuelven una vista previa. La IA llama de nuevo con `confirm=true` solo después de la confirmación.

### Cuenta, clientes y tags

| Herramienta | Qué hace |
|-------------|----------|
| `get_current_user` | Muestra el miembro conectado, el rol, el `provider_id` y si ve toda la agenda |
| `search_customers` / `list_customers` / `get_customer` / `create_customer` / `update_customer` | Busca, lista, consulta, crea y actualiza clientes |
| `list_customer_fields` | Lista campos estándar y personalizados, con el valor actual |
| `list_tags` / `list_customer_tags` / `create_tag` / `update_tag` / `delete_tag` | Tags de la organización. La eliminación solo ocurre con `confirm=true` |
| `add_customer_tag` / `remove_customer_tag` | Vincula o quita una tag del cliente |

### Agenda

| Herramienta | Qué hace |
|-------------|----------|
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | Lista agendas y cadastros |
| `list_available_slots` | Calcula horarios libres. Si no hay cupo, devuelve `reason`: `sem_horario_configurado`, `dia_lotado` o `agenda_fechada` |
| `list_appointments` / `get_appointment` | Lista y consulta citas. Fechas en `YYYY-MM-DD`, inclusivas, en el huso de la agenda. Acepta `page`, `order` y `mine` |
| `create_appointment` / `update_appointment` / `reschedule_appointment` | Crea, edita o reagenda. Fuera del horario, solo sigue con `force=true`. La respuesta dice si el cliente fue avisado |
| `update_appointment_status` / `cancel_appointment` / `delete_appointment` | Confirma, concluye, marca falta, cancela o elimina. La eliminación solo ocurre con `confirm=true` |

### Conversaciones

| Herramienta | Qué hace |
|-------------|----------|
| `list_inbox_chats` / `find_chats` / `list_customer_chats` | Lista la bandeja, busca por nombre y muestra los chats del cliente |
| `read_chat` / `search_chat` | Lee o busca mensajes. Sin `limit`, devuelve solo el total |
| `send_chat_message` / `schedule_chat_message` | Envía ahora o programa texto en el chat |
| `list_appointment_chats` | Lista citados, el chat vinculado y si se puede crear conversación por el teléfono |
| `list_whatsapp_channels` | Lista canales de WhatsApp, incluso desconectados, con orientación para reconectar |
| `send_appointment_message` | Envía texto al cliente de la cita. Sin chat, pide `channel_id` |
| `send_appointment_messages` | Vista previa y envío masivo. Sin chat, exige `channel_id`. Solo envía con `confirm=true` |

### CRM

| Herramienta | Qué hace |
|-------------|----------|
| `list_funnels` / `crm_search_customers` | Lista embudos y busca clientes en el embudo |
| `review_funnel_stage` | Revisa hasta 10 clientes de una etapa, con mensajes recientes recortados. Use `next_cursor` para el siguiente lote |
| `move_funnel_customer` / `move_funnel_customers` | Vista previa y movimiento. Solo mueve con `confirm=true` |
| `crm_open_stage_scan` / `crm_enqueue_stage_scan` | Consulta o abre la cola de barrido. La apertura pide `confirm=true` |

### Tareas, finanzas y operación

| Herramienta | Qué hace |
|-------------|----------|
| `list_task_projects` / `list_tasks` / `tasks_get` / `tasks_report` | Proyectos, lista, ficha e informe de tareas |
| `create_task` / `update_task` / `delete_task` | Crea, edita o elimina una tarea. La eliminación solo ocurre con `confirm=true` |
| `finance_list_accounts` / `finance_list_transactions` / `finance_report` | Cajas, lanzamientos e informe |
| `finance_list_categories` / `finance_list_cost_centers` / `finance_list_payment_methods` / `finance_search_customers` | Cadastros usados en el lanzamiento |
| `finance_create_transaction` / `finance_update_transaction` / `finance_post_transaction` / `finance_delete_transaction` | Crea, modifica, da de baja o elimina. Solo sigue con `confirm=true` |
| `list_channels` / `prepare_channel` / `start_channel` / `waha_qr` / `waha_pairing_code` | Lista e inicia la conexión de un canal |
| `disconnect_channel` / `delete_channel` | Desconecta o elimina. Solo sigue con `confirm=true` |
| `list_flows` / `get_flow` / `create_flow` / `save_flow_draft` | Lista, lee, crea y guarda el borrador. Las escrituras piden `confirm=true` |
| `list_ai_agents` / `list_agents` / `get_agent` / `list_flow_agents` | Lista y lee agentes de IA |
| `create_ai_agent` / `update_ai_agent` | Crea o edita un agente. Solo graba con `confirm=true` |
| `find_org_member` / `list_invite_teams` / `list_member_inbox` / `explain_member_inbox` | Miembros, equipos y bandeja de otro usuario |
| `invite_member` / `send_member_invite` | Invitación de miembro. Solo envía con `confirm=true` |
| `search_deployments` / `deployment_credits` / `quote_deployment` / `create_deployment` | Solicitudes de implantación. La creación pide `confirm=true` |

## Mensaje a los citados

Pida, por ejemplo, avisar a los clientes de mañana. La IA lista quién tiene chat y quién no, muestra la vista previa y solo envía después de la confirmación.

- Si ya existe una conversación abierta para el número, se reutiliza aunque no esté vinculada a la cita
- Sin chat, la IA lista los canales de WhatsApp y pregunta por cuál enviar
- Con el canal elegido, el chat se crea con el teléfono del cliente
- En WhatsApp Oficial, el texto libre depende de la ventana de 24 horas
- El período usa el huso de la agenda

## Revisión del embudo

Pida revisar a quienes están en una etapa. La IA lee un lote pequeño de conversaciones, sugiere quién debe cambiar y solo mueve después de la confirmación.

- Cada lote trae como máximo 10 clientes y hasta 30 mensajes recortados
- La revisión no sustituye el [barrido de Jev](/es/guide/crm/funnel-scan)
- Los requisitos de la etapa siguen valiendo al mover

## Seguridad

- Inicio de sesión OAuth 2.1 con PKCE; la contraseña no se envía al cliente MCP
- El token va solo en el header `Authorization: Bearer`
- Revoque el acceso en **Configuración → Conexiones MCP**
- Cambiar la contraseña también cierra las conexiones MCP

## Relacionados

- [Agenda](/es/guide/schedule/)
- [Embudos](/es/guide/crm/funnels)
- [Barrido de embudo](/es/guide/crm/funnel-scan)
- [Claves de API](/es/guide/integrations/api-keys)
