# Nodo: Botón Interactivo

Envía una lista de menú o botones de respuesta en WhatsApp y espera a que el cliente elija una opción.

## Visión General

El nodo **Botón Interactivo** pausa el flujo, envía el mensaje interactivo y sigue por la salida de la opción elegida. Sirve para menús, confirmaciones y ramificaciones en las que el cliente pulsa en lugar de escribir.

## Tipos

| Tipo | Descripción | Canales |
|------|-------------|---------|
| **Lista de Menú** | Título, descripción y secciones con opciones | WhatsApp QR Code y WhatsApp oficial |
| **Botones de Respuesta** | Hasta 3 botones con hasta 20 caracteres cada uno | Solo WhatsApp oficial |

## Configuraciones

### Lista de Menú

- Título y descripción del mensaje
- Texto del botón que abre la lista
- Pie de página opcional
- Secciones y filas, cada fila con título, descripción e identificador

### Botones de Respuesta

- Texto del mensaje
- Encabezado opcional (texto, imagen, video o documento)
- Pie de página opcional
- Hasta 3 botones

### Guardar Respuesta

Seleccione una variable para almacenar el texto de la opción elegida:

```
Variable: opcion_cliente
```

La respuesta quedará disponible como <code v-pre>{{opcion_cliente}}</code> en los nodos siguientes.

### Timeout

Configure el tiempo máximo de espera, en minutos:

| Configuración | Descripción |
|---------------|-------------|
| **Valor fijo** | Minutos sin respuesta (0 = desactivado) |
| **Variable** | Use una variable numérica |

Si el timeout expira, el flujo sigue por la salida de timeout.

### Opciones ocultas

No se envían al cliente. Se activan cuando la persona escribe el nombre de la opción o una de las variaciones, separadas por `|`.

### Volver a este nodo si el cliente pulsa después

Esta opción viene **activada**.

En WhatsApp, el clic en un botón o ítem de lista llega marcado como respuesta del mensaje en el que se envió el menú. Si el flujo ya avanzó — por timeout, otra pregunta o mensajes en el medio — y la **misma sesión sigue activa**, la atención vuelve a este nodo y sigue la salida del botón pulsado.

Desactive la opción si este nodo debe aceptar el clic solo mientras el flujo sigue detenido en él.

El retorno vale para mensajes enviados después de esta funcionalidad. Si la sesión ya terminó, el flujo está pausado o un agente asumió, el clic queda solo en el chat.

## Conexiones

| Handle | Posición | Descripción |
|--------|----------|-------------|
| Entrada | Izquierda | Recibe conexión del nodo anterior |
| Opción / Botón | Derecha | Cada fila de la lista o botón tiene su propia salida |
| Opción oculta | Derecha | El cliente escribió una variación configurada |
| Sin coincidencia | Derecha | Respuesta que no coincide con ninguna opción |
| Timeout | Derecha | El tiempo de espera expiró |

## Ejemplos de Uso

### Menú de botones

```
[Nodo Botón Interactivo]
  Tipo: Botones de Respuesta
  Texto: ¿Cómo puedo ayudar?
  Botón 1: Ventas → [Flujo Ventas]
  Botón 2: Soporte → [Flujo Soporte]
  Sin coincidencia → [Pedir que elija de nuevo]
```

### Clic después del timeout

```
[Nodo Botón Interactivo] → botones Sí / No, timeout 5 min
  Timeout → [Mensaje: ¿sigue ahí?]
  ...
El cliente pulsa Sí en el mensaje original
  → el flujo vuelve al nodo y sigue la salida Sí
```

## Buenas Prácticas

::: tip Textos cortos
Los botones aceptan hasta 20 caracteres. Las filas de lista aceptan hasta 24 en el título.
:::

::: tip Sin coincidencia
Configure la salida **Sin coincidencia** para cuando el cliente escribe en lugar de pulsar.
:::

::: tip Sesión activa
El retorno por el clic citado solo ocurre mientras la sesión del flujo sigue activa.
:::

## Disponibilidad

::: warning Atención
El nodo **Botón Interactivo** está disponible solo en flujos del tipo:
- **General** (general)
- **Cierre de Atención** (attendance_closure)

Los flujos silenciosos y de cambio de estado no pueden usar este nodo.
:::

## Próximos Pasos

- [Nodo: Esperar Respuesta](/es/guide/flows/nodes/input)
- [Nodo: Condición](/es/guide/flows/nodes/condition)
- [Changelog v2026.12.4](/es/changelog/2026/12/2026.12.4)
