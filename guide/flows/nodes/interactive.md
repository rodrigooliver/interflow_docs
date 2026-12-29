# Nó: Botão Interativo

Envia uma lista de menu ou botões de resposta no WhatsApp e espera o cliente escolher uma opção.

## Visão Geral

O nó **Botão Interativo** pausa o fluxo, envia a mensagem interativa e segue pela saída da opção escolhida. Serve para menus, confirmações e ramificações em que o cliente toca em vez de digitar.

## Tipos

| Tipo | Descrição | Canais |
|------|-----------|--------|
| **Lista de Menu** | Título, descrição e seções com opções | WhatsApp QR Code e WhatsApp oficial |
| **Botões de Resposta** | Até 3 botões com até 20 caracteres cada | Somente WhatsApp oficial |

## Configurações

### Lista de Menu

- Título e descrição da mensagem
- Texto do botão que abre a lista
- Rodapé opcional
- Seções e linhas, cada linha com título, descrição e identificador

### Botões de Resposta

- Texto da mensagem
- Cabeçalho opcional (texto, imagem, vídeo ou documento)
- Rodapé opcional
- Até 3 botões

### Salvar Resposta

Selecione uma variável para armazenar o texto da opção escolhida:

```
Variável: opcao_cliente
```

A resposta ficará disponível como <code v-pre>{{opcao_cliente}}</code> nos nós seguintes.

### Timeout

Configure o tempo máximo de espera, em minutos:

| Configuração | Descrição |
|--------------|-----------|
| **Valor Fixo** | Minutos sem resposta (0 = desativado) |
| **Variável** | Use uma variável numérica |

Se o timeout expirar, o fluxo segue pela saída de timeout.

### Opções ocultas

Não são enviadas ao cliente. Ativam quando a pessoa digita o nome da opção ou uma das variações, separadas por `|`.

### Voltar a este nó se o cliente clicar depois

Esta opção vem **ligada**.

No WhatsApp, o clique em um botão ou item de lista chega marcado como resposta da mensagem em que o menu foi enviado. Se o fluxo já tiver avançado — por timeout, outra pergunta ou mensagens no meio — e a **mesma sessão ainda estiver ativa**, o atendimento volta para este nó e segue a saída do botão clicado.

Desligue a opção se este nó deve aceitar o clique só enquanto o fluxo ainda estiver parado nele.

O retorno vale para mensagens enviadas depois desta funcionalidade. Se a sessão já tiver encerrado, o fluxo estiver pausado ou um atendente tiver assumido, o clique fica só no chat.

## Conexões

| Handle | Posição | Descrição |
|--------|---------|-----------|
| Entrada | Esquerda | Recebe conexão do nó anterior |
| Opção / Botão | Direita | Cada linha da lista ou botão tem a própria saída |
| Opção oculta | Direita | Cliente digitou uma variação configurada |
| Sem correspondência | Direita | Resposta que não bate com nenhuma opção |
| Timeout | Direita | Tempo de espera expirou |

## Exemplos de Uso

### Menu de botões

```
[Nó Botão Interativo]
  Tipo: Botões de Resposta
  Texto: Como posso ajudar?
  Botão 1: Vendas → [Fluxo Vendas]
  Botão 2: Suporte → [Fluxo Suporte]
  Sem correspondência → [Pedir para escolher de novo]
```

### Clique depois do timeout

```
[Nó Botão Interativo] → botões Sim / Não, timeout 5 min
  Timeout → [Mensagem: ainda está aí?]
  ...
Cliente clica em Sim na mensagem original
  → o fluxo volta ao nó e segue a saída Sim
```

## Boas Práticas

::: tip Textos curtos
Botões aceitam até 20 caracteres. Linhas de lista aceitam até 24 no título.
:::

::: tip Sem correspondência
Configure a saída **Sem correspondência** para quando o cliente digitar em vez de tocar.
:::

::: tip Sessão ativa
O retorno pelo clique citado só acontece enquanto a sessão do fluxo continua ativa.
:::

## Disponibilidade

::: warning Atenção
O nó **Botão Interativo** está disponível apenas em fluxos do tipo:
- **Geral** (general)
- **Encerramento de Atendimento** (attendance_closure)

Fluxos silenciosos e de mudança de status não podem usar este nó.
:::

## Próximos Passos

- [Nó: Aguardar Resposta](/guide/flows/nodes/input)
- [Nó: Condição](/guide/flows/nodes/condition)
- [Changelog v2026.12.4](/changelog/2026/12/2026.12.4)
