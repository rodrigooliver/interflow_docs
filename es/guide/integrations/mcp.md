# Servidor MCP

Conecte Claude, Cursor u otro cliente MCP a Interflow con inicio de sesión OAuth. No hace falta generar una API Key.

::: tip Acceso
URL del servidor: `{API_URL}/mcp`  
Conexiones autorizadas: **Configuración → Conexiones MCP**
:::

> Changelog: [v2026.12.2](/es/changelog/2026/12/2026.12.2)

## Cómo conectar

1. En el cliente MCP, agregue un servidor remoto con `https://v1.api.interflow.chat/mcp` (o la URL de su API + `/mcp`)
2. El cliente abre el inicio de sesión de Interflow
3. Elija la organización y los permisos
4. La lectura de clientes y agenda viene marcada; chats, CRM, tareas, finanzas y los demás módulos solo entran si usted los autoriza

La IA actúa como el miembro que autorizó. Quien no tiene **Ver todos los agendamientos** ve solo su propia agenda. Quien no ve todos los clientes solo revisa los suyos en el embudo. Quien no ve todos los chats solo lee y envía en las conversaciones a las que ya tiene acceso.

Si la conexión ya existía, autorice de nuevo para liberar chats, CRM y los nuevos módulos.

## Permisos

| Permiso | Qué libera |
|---------|------------|
| Leer clientes / Leer agenda | Búsqueda de clientes y consulta de la agenda |
| Crear clientes / Crear y modificar citas | Alta de clientes y cambios en la agenda |
| Leer conversaciones | Ver el chat vinculado a la cita y los mensajes de la revisión del embudo |
| Enviar mensajes en los chats | Enviar texto a los citados, incluso creando el chat por el número |
| Revisar embudo y conversaciones | Listar embudos y revisar clientes de una etapa |
| Mover clientes en el embudo | Cambiar la etapa después de la revisión |
| Leer / modificar tareas | Consultar, crear, editar y eliminar tareas |
| Leer / modificar finanzas | Consultar cajas, lanzamientos e informes; la escritura pide confirmación |
| Leer / modificar canales | Listar canales e iniciar, desconectar o eliminar una conexión |
| Leer / modificar flujos | Listar, crear y guardar el borrador de un flujo |
| Leer / modificar agentes | Listar, crear y editar agentes de IA |
| Leer / invitar miembros | Consultar miembros y enviar invitación |
| Leer / crear solicitudes | Consultar y abrir una solicitud de implantación |

## Herramientas

| Herramienta | Qué hace |
|-------------|----------|
| `get_current_user` | Muestra el miembro conectado, el rol, el `provider_id` y si ve toda la agenda |
| `search_customers` / `get_customer` / `create_customer` | Busca, consulta y crea clientes |
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | Lista agendas y cadastros |
| `list_available_slots` | Calcula horarios libres. Si no hay cupo, devuelve `reason`: `sem_horario_configurado`, `dia_lotado` o `agenda_fechada` |
| `list_appointments` / `get_appointment` | Lista y consulta citas. Fechas en `YYYY-MM-DD`, inclusivas, en el huso de la agenda. Acepta `page`, `order` y `mine` |
| `create_appointment` / `reschedule_appointment` | Crea o reagenda. Fuera del horario, solo sigue con `force=true`. La respuesta dice si el cliente fue avisado |
| `update_appointment_status` / `cancel_appointment` | Confirma, concluye, marca falta o cancela, e informa si el cliente fue avisado |
| `list_appointment_chats` | Lista citados, el chat vinculado y si se puede crear conversación por el teléfono. Período: `today`, `tomorrow`, `this_week`, `next_week`, o `start_date`/`end_date`. Estado predeterminado: `scheduled` y `confirmed` |
| `list_whatsapp_channels` | Lista canales de WhatsApp, incluso desconectados, con orientación para reconectar |
| `send_appointment_message` | Envía texto al cliente de la cita. Sin chat, pide `channel_id` y reutiliza una conversación abierta de ese número |
| `send_appointment_messages` | Vista previa y envío masivo. Sin chat, exige `channel_id`. Solo envía con `confirm=true` |
| `list_funnels` | Lista embudos y etapas del CRM |
| `review_funnel_stage` | Revisa hasta 10 clientes de una etapa, con mensajes recientes recortados. Use `next_cursor` para el siguiente lote |
| `move_funnel_customer` | Vista previa y movimiento de un cliente. Solo mueve con `confirm=true` |
| `move_funnel_customers` | Vista previa y movimiento de hasta 10 clientes. Solo mueve con `confirm=true` |
| `list_customers` / `list_customer_fields` / `update_customer` | Lista clientes y campos, y actualiza la ficha |
| `list_tags` / `create_tag` / `add_customer_tag` | Tags de la organización y vínculo con el cliente |
| `list_inbox_chats` / `read_chat` / `send_chat_message` | Bandeja, lectura y envío en el chat |
| `list_tasks` / `create_task` / `update_task` / `delete_task` | Tareas. La eliminación solo ocurre con `confirm=true` |
| `finance_list_transactions` / `finance_create_transaction` | Finanzas. Las escrituras piden `confirm=true` |
| `list_channels` / `disconnect_channel` / `delete_channel` | Canales. Desconectar y eliminar piden `confirm=true` |
| `list_flows` / `create_flow` / `save_flow_draft` | Flujos. Las escrituras piden `confirm=true` |
| `list_ai_agents` / `create_ai_agent` / `update_ai_agent` | Agentes de IA |
| `invite_member` / `send_member_invite` | Invitación de miembro. Solo envía con `confirm=true` |
| `search_deployments` / `create_deployment` | Solicitudes de implantación |

Las tools de negocio del Copilot entran en este catálogo. Las tools de pantalla, como `read_page` y `click_page`, siguen solo en el Copilot.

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
