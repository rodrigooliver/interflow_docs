# Node: Interactive Button

Sends a menu list or reply buttons on WhatsApp and waits for the customer to choose an option.

## Overview

The **Interactive Button** node pauses the flow, sends the interactive message, and continues through the selected option. Use it for menus, confirmations, and branches where the customer taps instead of typing.

## Types

| Type | Description | Channels |
|------|-------------|----------|
| **Menu List** | Title, description, and sections with options | WhatsApp QR Code and WhatsApp Official |
| **Reply Buttons** | Up to 3 buttons with up to 20 characters each | WhatsApp Official only |

## Settings

### Menu List

- Message title and description
- Label of the button that opens the list
- Optional footer
- Sections and rows, each row with title, description, and identifier

### Reply Buttons

- Message text
- Optional header (text, image, video, or document)
- Optional footer
- Up to 3 buttons

### Save Response

Select a variable to store the chosen option text:

```
Variable: customer_option
```

The answer will be available as <code v-pre>{{customer_option}}</code> in later nodes.

### Timeout

Set the maximum wait time, in minutes:

| Setting | Description |
|---------|-------------|
| **Fixed value** | Minutes without a reply (0 = disabled) |
| **Variable** | Use a numeric variable |

If the timeout expires, the flow follows the timeout output.

### Hidden options

They are not sent to the customer. They trigger when the person types the option name or one of the variations, separated by `|`.

### Return to this node if the customer taps later

This option is **on** by default.

On WhatsApp, a tap on a button or list item arrives marked as a reply to the message that sent the menu. If the flow has already moved on — because of a timeout, another question, or messages in between — and the **same session is still active**, the conversation returns to this node and follows the tapped button.

Turn the option off if this node should accept the tap only while the flow is still waiting on it.

The return works for messages sent after this feature. If the session has already ended, the flow is paused, or an agent has taken over, the tap stays in the chat only.

## Connections

| Handle | Position | Description |
|--------|----------|-------------|
| Input | Left | Receives the connection from the previous node |
| Option / Button | Right | Each list row or button has its own output |
| Hidden option | Right | The customer typed a configured variation |
| No match | Right | Reply that does not match any option |
| Timeout | Right | Wait time expired |

## Usage Examples

### Button menu

```
[Interactive Button node]
  Type: Reply Buttons
  Text: How can I help?
  Button 1: Sales → [Sales flow]
  Button 2: Support → [Support flow]
  No match → [Ask to choose again]
```

### Tap after timeout

```
[Interactive Button node] → Yes / No buttons, 5 min timeout
  Timeout → [Message: are you still there?]
  ...
Customer taps Yes on the original message
  → the flow returns to the node and follows the Yes output
```

## Best Practices

::: tip Short labels
Buttons accept up to 20 characters. List rows accept up to 24 in the title.
:::

::: tip No match
Configure the **No match** output for when the customer types instead of tapping.
:::

::: tip Active session
Return from a quoted tap only happens while the flow session is still active.
:::

## Availability

::: warning Attention
The **Interactive Button** node is available only in flows of type:
- **General** (general)
- **Attendance closure** (attendance_closure)

Silent flows and status-change flows cannot use this node.
:::

## Next Steps

- [Node: Wait for Response](/en/guide/flows/nodes/input)
- [Node: Condition](/en/guide/flows/nodes/condition)
- [Changelog v2026.12.4](/en/changelog/2026/12/2026.12.4)
