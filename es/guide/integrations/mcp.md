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
4. La lectura de clientes y agenda viene marcada; chats, CRM y escritura solo entran si usted los autoriza

La IA actúa como el miembro que autorizó. Quien no tiene **Ver todos los agendamientos** ve solo su propia agenda. Quien no ve todos los clientes solo revisa los suyos en el embudo. Quien no ve todos los chats solo lee y envía en las conversaciones a las que ya tiene acceso.

Si la conexión ya existía, autorice de nuevo para liberar chats y CRM.

## Permisos

| Permiso | Qué libera |
|---------|------------|
| Leer clientes / Leer agenda | Búsqueda de clientes y consulta de la agenda |
| Crear clientes / Crear y modificar citas | Alta de clientes y cambios en la agenda |
| Leer conversaciones | Ver el chat vinculado a la cita y los mensajes de la revisión del embudo |
| Enviar mensajes en los chats | Enviar texto a los citados, incluso creando el chat por el número |
| Revisar embudo y conversaciones | Listar embudos y revisar clientes de una etapa |
| Mover clientes en el embudo | Cambiar la etapa después de la revisión |

## Herramientas

| Herramienta | Qué hace |
|-------------|----------|
| `search_customers` / `get_customer` / `create_customer` | Busca, consulta y crea clientes |
| `list_schedules` / `list_services` / `list_providers` / `list_locations` | Lista agendas y cadastros |
| `list_available_slots` | Calcula horarios libres |
| `list_appointments` / `get_appointment` | Lista y consulta citas |
| `create_appointment` / `reschedule_appointment` | Crea o reagenda |
| `update_appointment_status` / `cancel_appointment` | Confirma, concluye, marca falta o cancela |
| `list_appointment_chats` | Lista citados, el chat vinculado y si se puede crear conversación por el teléfono. Período: `today`, `tomorrow`, `this_week`, `next_week`, o `start_date`/`end_date`. Estado predeterminado: `scheduled` y `confirmed` |
| `list_whatsapp_channels` | Lista los canales de WhatsApp conectados que el miembro puede usar para iniciar conversación |
| `send_appointment_message` | Envía texto al cliente de la cita. Sin chat, pide `channel_id` y reutiliza una conversación abierta de ese número |
| `send_appointment_messages` | Vista previa y envío masivo. Sin chat, exige `channel_id`. Solo envía con `confirm=true` |
| `list_funnels` | Lista embudos y etapas del CRM |
| `review_funnel_stage` | Revisa hasta 10 clientes de una etapa, con mensajes recientes recortados. Use `next_cursor` para el siguiente lote |
| `move_funnel_customer` | Mueve un cliente de etapa |
| `move_funnel_customers` | Vista previa y movimiento de hasta 10 clientes. Solo mueve con `confirm=true` |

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
