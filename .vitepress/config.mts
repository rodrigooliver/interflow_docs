import { defineConfig } from 'vitepress'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// URL base do site (usado para sitemap e meta tags)
const SITE_URL = 'https://docs.interflow.chat'

// Sidebar compartilhada (mesma estrutura para todos os idiomas)
function getSidebar(lang: string = '') {
  const prefix = lang ? `/${lang}` : ''
  
  return {
    [`${prefix}/guide/`]: [
      {
        text: lang === 'en' ? 'Getting Started' : lang === 'es' ? 'Primeros Pasos' : 'Primeiros Passos',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Introduction' : lang === 'es' ? 'Introducción' : 'Introdução', link: `${prefix}/guide/introduction` },
          { text: lang === 'en' ? 'Quick Start' : lang === 'es' ? 'Inicio Rápido' : 'Início Rápido', link: `${prefix}/guide/quick-start` },
          { text: lang === 'en' ? 'Dashboard' : lang === 'es' ? 'Dashboard' : 'Dashboard', link: `${prefix}/guide/dashboard` }
        ]
      },
      {
        text: lang === 'en' ? 'Communication Channels' : lang === 'es' ? 'Canales de Atención' : 'Canais de Atendimento',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/channels/` },
          { text: lang === 'en' ? 'Start chat visibility' : lang === 'es' ? 'Visibilidad al iniciar chat' : 'Visibilidade ao iniciar conversa', link: `${prefix}/guide/channels/start-chat-visibility` },
          { text: lang === 'en' ? 'Audio transcription' : lang === 'es' ? 'Transcripción de audios' : 'Transcrição de áudios', link: `${prefix}/guide/channels/audio-transcription` },
          {
            text: 'WhatsApp Business',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión general' : 'Visão geral', link: `${prefix}/guide/channels/whatsapp-business` },
              { text: lang === 'en' ? 'Templates' : lang === 'es' ? 'Plantillas' : 'Templates', link: `${prefix}/guide/channels/whatsapp-templates` },
              { text: lang === 'en' ? 'Errors' : lang === 'es' ? 'Errores' : 'Erros', link: `${prefix}/guide/channels/whatsapp-business-errors` }
            ]
          },
          { text: 'WhatsApp WAHA', link: `${prefix}/guide/channels/whatsapp-waha` },
          { text: 'Instagram', link: `${prefix}/guide/channels/instagram` },
          { text: 'Facebook Messenger', link: `${prefix}/guide/channels/facebook` },
          { text: 'Email', link: `${prefix}/guide/channels/email` },
          { text: 'Telegram Bot', link: `${prefix}/guide/channels/telegram` }
        ]
      },
      {
        text: lang === 'en' ? 'Chat & Support' : lang === 'es' ? 'Chat y Atención' : 'Chat e Atendimento',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Chat Interface' : lang === 'es' ? 'Interfaz de Chat' : 'Interface de Chat', link: `${prefix}/guide/chat/interface` },
          { text: lang === 'en' ? 'Shared folder' : lang === 'es' ? 'Carpeta compartida' : 'Pasta compartilhada', link: `${prefix}/guide/files/shared-folder` },
          { text: lang === 'en' ? 'Conversation filters' : lang === 'es' ? 'Filtros de conversaciones' : 'Filtros de conversas', link: `${prefix}/guide/chat/filters` },
          { text: lang === 'en' ? 'WhatsApp group notifications' : lang === 'es' ? 'Notificaciones de grupos de WhatsApp' : 'Notificações de grupos do WhatsApp', link: `${prefix}/guide/chat/whatsapp-group-notifications` },
          { text: lang === 'en' ? 'Online / Away status' : lang === 'es' ? 'Estado En línea / Ausente' : 'Status Online / Ausente', link: `${prefix}/guide/chat/agent-away` },
          { text: lang === 'en' ? 'Bulk Messages' : lang === 'es' ? 'Disparos masivos' : 'Disparos em Massa', link: `${prefix}/guide/chat/bulk-messages` },
          { text: 'Tags', link: `${prefix}/guide/chat/tags` },
          { text: lang === 'en' ? 'Closure Types' : lang === 'es' ? 'Tipos de cierre' : 'Tipos de Encerramento', link: `${prefix}/guide/chat/closure-types` },
          { text: lang === 'en' ? 'Message Shortcut Sequences' : lang === 'es' ? 'Secuencias en Atajos de Mensaje' : 'Atalhos de Mensagem em Sequência', link: `${prefix}/guide/chat/message-shortcuts` },
          { text: lang === 'en' ? 'System voices' : lang === 'es' ? 'Voces del sistema' : 'Vozes do sistema', link: `${prefix}/guide/chat/system-voices` },
          { text: lang === 'en' ? 'Text Enhancer' : lang === 'es' ? 'Mejorador de Texto' : 'Melhorador de Texto', link: `${prefix}/guide/chat/text-enhancer` }
        ]
      },
      {
        text: lang === 'en' ? 'Tasks' : lang === 'es' ? 'Tareas' : 'Tarefas',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión general' : 'Visão geral', link: `${prefix}/guide/tasks/` },
          { text: lang === 'en' ? 'Templates' : lang === 'es' ? 'Plantillas' : 'Templates', link: `${prefix}/guide/tasks/templates` },
          { text: lang === 'en' ? 'Task templates' : lang === 'es' ? 'Plantillas de tareas' : 'Templates de tarefas', link: `${prefix}/guide/tasks/task-templates` },
          { text: lang === 'en' ? 'Automations' : lang === 'es' ? 'Automatizaciones' : 'Automações', link: `${prefix}/guide/tasks/project-automations` }
        ]
      },
      {
        text: lang === 'en' ? 'Automation & Flows' : lang === 'es' ? 'Automatización y Flujos' : 'Automação e Fluxos',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Flow Builder' : lang === 'es' ? 'Constructor de Flujos' : 'Construtor de Fluxos', link: `${prefix}/guide/flows/builder` },
          { text: lang === 'en' ? 'Checkpoint Node' : lang === 'es' ? 'Punto de Control' : 'Ponto de Controle', link: `${prefix}/guide/flows/follow-up-response-rate` },
          { 
            text: lang === 'en' ? 'Node Types' : lang === 'es' ? 'Tipos de Nodos' : 'Tipos de Nós',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/flows/nodes/` },
              { text: 'Start', link: `${prefix}/guide/flows/nodes/start` },
              { text: lang === 'en' ? 'Text Message' : lang === 'es' ? 'Mensaje de Texto' : 'Mensagem de Texto', link: `${prefix}/guide/flows/nodes/text` },
              { text: lang === 'en' ? 'Send Audio' : lang === 'es' ? 'Enviar Audio' : 'Enviar Áudio', link: `${prefix}/guide/flows/nodes/audio` },
              { text: lang === 'en' ? 'Send Image' : lang === 'es' ? 'Enviar Imagen' : 'Enviar Imagem', link: `${prefix}/guide/flows/nodes/image` },
              { text: lang === 'en' ? 'Send Video' : lang === 'es' ? 'Enviar Video' : 'Enviar Vídeo', link: `${prefix}/guide/flows/nodes/video` },
              { text: lang === 'en' ? 'Send Document' : lang === 'es' ? 'Enviar Documento' : 'Enviar Documento', link: `${prefix}/guide/flows/nodes/document` },
              { text: lang === 'en' ? 'Send Email' : lang === 'es' ? 'Enviar Email' : 'Enviar Email', link: `${prefix}/guide/flows/nodes/email` },
              { text: lang === 'en' ? 'WhatsApp Template' : lang === 'es' ? 'Plantilla de WhatsApp' : 'Template do WhatsApp', link: `${prefix}/guide/flows/nodes/whatsapp-template` },
              { text: 'Input', link: `${prefix}/guide/flows/nodes/input` },
              { text: lang === 'en' ? 'Interactive Button' : lang === 'es' ? 'Botón Interactivo' : 'Botão Interativo', link: `${prefix}/guide/flows/nodes/interactive` },
              { text: 'Delay', link: `${prefix}/guide/flows/nodes/delay` },
              { text: lang === 'en' ? 'Variable' : lang === 'es' ? 'Variable' : 'Variável', link: `${prefix}/guide/flows/nodes/variable` },
              { text: lang === 'en' ? 'Condition' : lang === 'es' ? 'Condición' : 'Condição', link: `${prefix}/guide/flows/nodes/condition` },
              { text: lang === 'en' ? 'Random' : lang === 'es' ? 'Aleatorio' : 'Aleatório', link: `${prefix}/guide/flows/nodes/random` },
              { text: lang === 'en' ? 'Update Customer' : lang === 'es' ? 'Actualizar Cliente' : 'Atualizar Cliente', link: `${prefix}/guide/flows/nodes/update-customer` },
              { text: lang === 'en' ? 'Create Task' : lang === 'es' ? 'Crear Tarea' : 'Criar Tarefa', link: `${prefix}/guide/flows/nodes/create-task` },
              { text: 'Jump To', link: `${prefix}/guide/flows/nodes/jump-to` },
              { text: lang === 'en' ? 'System Message' : lang === 'es' ? 'Mensaje de Sistema' : 'Mensagem de Sistema', link: `${prefix}/guide/flows/nodes/system-message` },
              { text: lang === 'en' ? 'Private Note' : lang === 'es' ? 'Nota Privada' : 'Nota Privada', link: `${prefix}/guide/flows/nodes/private-note` },
              { text: lang === 'en' ? 'Close Attendance' : lang === 'es' ? 'Cerrar Atención' : 'Encerrar Atendimento', link: `${prefix}/guide/flows/nodes/close-attendance` },
              { text: lang === 'en' ? 'AI Agent' : lang === 'es' ? 'Agente IA' : 'Agente IA', link: `${prefix}/guide/flows/nodes/agenteia` },
              { text: 'OpenAI', link: `${prefix}/guide/flows/nodes/openai` },
              { text: lang === 'en' ? 'AI Decider' : 'Decisor IA', link: `${prefix}/guide/flows/nodes/ai-decision` },
              { text: 'ElevenLabs TTS', link: `${prefix}/guide/flows/nodes/elevenlabs` },
              { text: 'Minimax TTS', link: `${prefix}/guide/flows/nodes/minimax` },
              { text: lang === 'en' ? 'HTTP Request' : lang === 'es' ? 'Solicitud HTTP' : 'Requisição HTTP', link: `${prefix}/guide/flows/nodes/request` },
              { text: lang === 'en' ? 'Webhook Trigger' : lang === 'es' ? 'Webhook Trigger' : 'Webhook Trigger', link: `${prefix}/guide/flows/nodes/webhook-trigger` },
              { text: lang === 'en' ? 'Call Another Flow' : lang === 'es' ? 'Llamar otro Flujo' : 'Chamar outro Fluxo', link: `${prefix}/guide/flows/nodes/call-flow` },
              { text: lang === 'en' ? 'Group' : lang === 'es' ? 'Grupo' : 'Grupo', link: `${prefix}/guide/flows/nodes/group` },
              { text: 'POS', link: `${prefix}/guide/flows/nodes/pos` }
            ]
          }
        ]
      },
      {
        text: lang === 'en' ? 'Copilot' : lang === 'es' ? 'Copiloto' : 'Copiloto',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/copilot` }
        ]
      },
      {
        text: lang === 'en' ? 'Requests' : lang === 'es' ? 'Solicitudes' : 'Solicitações',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/deployments` }
        ]
      },
      {
        text: lang === 'en' ? 'AI Agents' : lang === 'es' ? 'Agentes IA' : 'Agentes IA',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/ai-agents/` },
          { text: lang === 'en' ? 'Run on a message' : lang === 'es' ? 'Ejecutar en un mensaje' : 'Executar em uma mensagem', link: `${prefix}/guide/ai-agents/run-on-message` },
          { text: lang === 'en' ? 'Channel and conditions' : lang === 'es' ? 'Canal y condiciones' : 'Canal e condições', link: `${prefix}/guide/ai-agents/channel-conditions` },
          { text: lang === 'en' ? 'Decision before the agent' : lang === 'es' ? 'Decisión antes del agente' : 'Decisão antes do agente', link: `${prefix}/guide/ai-agents/decision-gate` },
          {
            text: lang === 'en' ? 'AI Tools' : lang === 'es' ? 'Herramientas de IA' : 'Ferramentas da IA',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/ai-agents/tools/` },
              { text: lang === 'en' ? 'Change Customer Name' : lang === 'es' ? 'Cambiar Nombre del Cliente' : 'Alterar Nome do Cliente', link: `${prefix}/guide/ai-agents/tools/change-customer-name` },
              { text: lang === 'en' ? 'Update Customer Data' : lang === 'es' ? 'Actualizar Datos del Cliente' : 'Atualizar Dados do Cliente', link: `${prefix}/guide/ai-agents/tools/update-customer-data` },
              { text: lang === 'en' ? 'Update Customer Contact' : lang === 'es' ? 'Cambiar Contacto del Cliente' : 'Alterar Contato do Cliente', link: `${prefix}/guide/ai-agents/tools/change-customer-contact` },
              { text: lang === 'en' ? 'Update Customer Address' : lang === 'es' ? 'Cambiar Dirección del Cliente' : 'Alterar Endereço do Cliente', link: `${prefix}/guide/ai-agents/tools/change-customer-address` },
              { text: lang === 'en' ? 'Query API' : lang === 'es' ? 'Consultar API' : 'Consultar API', link: `${prefix}/guide/ai-agents/tools/query-api` },
              { text: lang === 'en' ? 'Research Websites' : lang === 'es' ? 'Investigar Sitios' : 'Pesquisar em Sites', link: `${prefix}/guide/ai-agents/tools/research-websites` },
              { text: lang === 'en' ? 'Create or continue chat' : lang === 'es' ? 'Crear o continuar chat' : 'Criar ou continuar chat', link: `${prefix}/guide/ai-agents/tools/create-chat` },
              { text: lang === 'en' ? 'Transfer to Team' : lang === 'es' ? 'Transferir a Equipo' : 'Transferir para Equipe', link: `${prefix}/guide/ai-agents/tools/transfer-to-team` },
              { text: lang === 'en' ? 'Schedule' : lang === 'es' ? 'Agendar' : 'Agendar', link: `${prefix}/guide/ai-agents/tools/schedule` },
              { text: lang === 'en' ? 'Confirm Appointment' : lang === 'es' ? 'Confirmar Cita' : 'Confirmar Agendamento', link: `${prefix}/guide/ai-agents/tools/confirm-schedule` },
              { text: lang === 'en' ? 'Change Funnel' : lang === 'es' ? 'Cambiar Embudo' : 'Alterar Funil', link: `${prefix}/guide/ai-agents/tools/change-funnel` },
              { text: lang === 'en' ? 'When Unable to Answer' : lang === 'es' ? 'Cuando No Sepa Responder' : 'Quando Não Souber Responder', link: `${prefix}/guide/ai-agents/tools/unknown-response` },
              { text: lang === 'en' ? 'Change Return Date' : lang === 'es' ? 'Cambiar Fecha de Retorno' : 'Alterar Data de Retorno', link: `${prefix}/guide/ai-agents/tools/change-return-date` },
              { text: lang === 'en' ? 'Custom Actions' : lang === 'es' ? 'Acciones Personalizadas' : 'Ações Personalizadas', link: `${prefix}/guide/ai-agents/tools/custom-actions` },
            ]
          }
        ]
      },
      {
        text: lang === 'en' ? 'Buses' : lang === 'es' ? 'Autobuses' : 'Ônibus',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión general' : 'Visão geral', link: `${prefix}/guide/bus/` },
        ]
      },
      {
        text: lang === 'en' ? 'Schedule' : lang === 'es' ? 'Agenda' : 'Agenda',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/schedule/` },
          { text: lang === 'en' ? 'Locations and rooms' : lang === 'es' ? 'Locales y salas' : 'Locais e salas', link: `${prefix}/guide/schedule/locations` },
          { text: lang === 'en' ? 'Push reminders' : lang === 'es' ? 'Recordatorios push' : 'Lembretes push', link: `${prefix}/guide/schedule/push-reminders` },
          { text: lang === 'en' ? 'Silent flows by status' : lang === 'es' ? 'Flujos silenciosos por estado' : 'Fluxos silenciosos por status', link: `${prefix}/guide/schedule/silent-flows` },
          { text: lang === 'en' ? 'Public booking' : lang === 'es' ? 'Reserva pública' : 'Agendamento público', link: `${prefix}/guide/schedule/booking` }
        ]
      },
      {
        text: lang === 'en' ? 'CRM & Customers' : lang === 'es' ? 'CRM y Clientes' : 'CRM e Clientes',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Customer Management' : lang === 'es' ? 'Gestión de Clientes' : 'Gerenciamento de Clientes', link: `${prefix}/guide/crm/customers` },
          { text: lang === 'en' ? 'Customer macros' : lang === 'es' ? 'Macros de cliente' : 'Macros de cliente', link: `${prefix}/guide/crm/customer-macros` },
          { text: lang === 'en' ? 'Sales Funnels' : lang === 'es' ? 'Embudos de venta' : 'Funis de Venda', link: `${prefix}/guide/crm/funnels` },
          { text: lang === 'en' ? 'Funnel scan' : lang === 'es' ? 'Barrido del embudo' : 'Varredura de funil', link: `${prefix}/guide/crm/funnel-scan` }
        ]
      },
      {
        text: lang === 'en' ? 'HR / Time clock' : lang === 'es' ? 'RRHH / Fichaje' : 'RH / Ponto',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/hr/` }
        ]
      },
      {
        text: lang === 'en' ? 'Document Templates' : lang === 'es' ? 'Plantillas de Documentos' : 'Modelos de Documentos',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/documents/` },
          { text: lang === 'en' ? 'Creating Templates' : lang === 'es' ? 'Crear Plantillas' : 'Criar Modelos', link: `${prefix}/guide/documents/templates` },
          { text: lang === 'en' ? 'Variables & Helpers' : lang === 'es' ? 'Variables y Helpers' : 'Variáveis e Helpers', link: `${prefix}/guide/documents/variables` },
          { text: lang === 'en' ? 'Conditionals' : lang === 'es' ? 'Condicionales' : 'Condicionais', link: `${prefix}/guide/documents/conditionals` }
        ]
      },
      {
        text: lang === 'en' ? 'Reports' : lang === 'es' ? 'Informes' : 'Relatórios',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/reports/` },
          { text: lang === 'en' ? 'Message Volume' : lang === 'es' ? 'Volumen de Mensajes' : 'Volume de Mensagens', link: `${prefix}/guide/reports/volume-reports` }
        ]
      },
      {
        text: lang === 'en' ? 'Settings' : lang === 'es' ? 'Configuraciones' : 'Configurações',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/settings/` },
          { text: lang === 'en' ? 'Away messages' : lang === 'es' ? 'Mensajes de ausencia' : 'Mensagens de ausência', link: `${prefix}/guide/settings/away-messages` },
          { text: 'Bases', link: `${prefix}/guide/settings/bases` },
          { text: lang === 'en' ? 'Teams' : lang === 'es' ? 'Equipos' : 'Equipes', link: `${prefix}/guide/teams/` }
        ]
      },
      {
        text: lang === 'en' ? 'Integrations' : lang === 'es' ? 'Integraciones' : 'Integrações',
        collapsed: false,
        items: [
          { text: 'OpenAI', link: `${prefix}/guide/integrations/openai` },
          { text: 'DeepSeek', link: `${prefix}/guide/integrations/deepseek` },
          { text: 'Gemini', link: `${prefix}/guide/integrations/gemini` },
          { text: 'ElevenLabs', link: `${prefix}/guide/integrations/elevenlabs` },
          { text: 'Minimax', link: `${prefix}/guide/integrations/minimax` },
          { text: 'Firecrawl', link: `${prefix}/guide/integrations/firecrawl` },
          { text: 'AWS S3', link: `${prefix}/guide/integrations/s3` },
          { text: lang === 'en' ? 'API Keys' : lang === 'es' ? 'Claves de API' : 'Chaves de API', link: `${prefix}/guide/integrations/api-keys` },
          { text: lang === 'en' ? 'MCP server' : lang === 'es' ? 'Servidor MCP' : 'Servidor MCP', link: `${prefix}/guide/integrations/mcp` },
          { text: 'Webhooks', link: `${prefix}/guide/integrations/webhooks` }
        ]
      },
      {
        text: lang === 'en' ? 'Customer Billing' : lang === 'es' ? 'Facturación' : 'Cobrança',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/billing/` }
        ]
      },
      {
        text: lang === 'en' ? 'Financial' : lang === 'es' ? 'Financiero' : 'Financeiro',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/financial/` },
          { text: lang === 'en' ? 'Import a statement' : lang === 'es' ? 'Importar extracto' : 'Importar extrato', link: `${prefix}/guide/financial/import` },
          { text: lang === 'en' ? 'Reconciliation' : lang === 'es' ? 'Conciliación' : 'Conciliação', link: `${prefix}/guide/financial/reconciliation` },
          { text: lang === 'en' ? 'Post multiple' : lang === 'es' ? 'Registrar múltiples' : 'Lançar múltiplos', link: `${prefix}/guide/financial/grouping` }
        ]
      },
      {
        text: lang === 'en' ? 'POS' : lang === 'es' ? 'PDV' : 'PDV',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/pos/` }
        ]
      },
      {
        text: lang === 'en' ? 'UTM Tracking' : lang === 'es' ? 'UTM / Tracking' : 'UTM / Tracking',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/utm/` }
        ]
      },
      {
        text: lang === 'en' ? 'Medical (EMR)' : lang === 'es' ? 'Médico (EMR)' : 'Médico (EMR)',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/medical/` }
        ]
      },
      {
        text: lang === 'en' ? 'Partner Portal' : lang === 'es' ? 'Portal del socio' : 'Portal do Parceiro',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/guide/partner/` }
        ]
      }
    ],
    [`${prefix}/api/`]: [
      {
        text: lang === 'en' ? 'API Reference' : lang === 'es' ? 'Referencia de API' : 'Referência da API',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Introduction' : lang === 'es' ? 'Introducción' : 'Introdução', link: `${prefix}/api/` },
          { text: lang === 'en' ? 'Authentication' : lang === 'es' ? 'Autenticación' : 'Autenticação', link: `${prefix}/api/authentication` },
          { text: lang === 'en' ? 'Errors' : lang === 'es' ? 'Errores' : 'Erros', link: `${prefix}/api/errors` },
          { text: lang === 'en' ? 'API inventory' : lang === 'es' ? 'Inventario de la API' : 'Inventário da API', link: `${prefix}/api/status` }
        ]
      },
      {
        text: 'Chats',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Create Chat' : lang === 'es' ? 'Crear Chat' : 'Criar Chat', link: `${prefix}/api/chats/create` },
          { text: lang === 'en' ? 'Send Template' : lang === 'es' ? 'Enviar Plantilla' : 'Enviar Template', link: `${prefix}/api/chats/send-template` }
        ]
      },
      {
        text: lang === 'en' ? 'Messages' : lang === 'es' ? 'Mensajes' : 'Mensagens',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Send Message' : lang === 'es' ? 'Enviar Mensaje' : 'Enviar Mensagem', link: `${prefix}/api/messages/send` },
          { text: lang === 'en' ? 'Message Sequence' : lang === 'es' ? 'Secuencia' : 'Sequência', link: `${prefix}/api/messages/sequence` },
          { text: lang === 'en' ? 'Shortcuts & sequences' : lang === 'es' ? 'Atajos y secuencias' : 'Atalhos e sequências', link: `${prefix}/api/messages/shortcuts` }
        ]
      },
      {
        text: lang === 'en' ? 'Customers' : lang === 'es' ? 'Clientes' : 'Clientes',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Create' : lang === 'es' ? 'Crear' : 'Criar', link: `${prefix}/api/customers/create` },
          { text: lang === 'en' ? 'Update' : lang === 'es' ? 'Actualizar' : 'Atualizar', link: `${prefix}/api/customers/update` },
          { text: 'Tags', link: `${prefix}/api/customers/tags` },
          { text: lang === 'en' ? 'Notes' : lang === 'es' ? 'Notas' : 'Notas', link: `${prefix}/api/customers/notes` },
          { text: lang === 'en' ? 'CRM Stage' : lang === 'es' ? 'Etapa CRM' : 'Estágio CRM', link: `${prefix}/api/customers/stage` },
          { text: lang === 'en' ? 'Custom Fields' : lang === 'es' ? 'Campos personalizados' : 'Campos personalizados', link: `${prefix}/api/customers/field-values` }
        ]
      },
      {
        text: 'Tags',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/api/tags/` }
        ]
      }
    ],
    [`${prefix}/features/`]: [
      {
        text: lang === 'en' ? 'Features' : lang === 'es' ? 'Recursos' : 'Recursos',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/features/` }
        ]
      },
      {
        text: lang === 'en' ? 'Communication' : lang === 'es' ? 'Comunicación' : 'Comunicação',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Multi-Channel' : lang === 'es' ? 'Atención multicanal' : 'Atendimento Multicanal', link: `${prefix}/features/channels` },
          { text: lang === 'en' ? 'Chat & Support' : lang === 'es' ? 'Chat y atención' : 'Chat e Atendimento', link: `${prefix}/features/chat` },
          { text: lang === 'en' ? 'Automation & AI' : lang === 'es' ? 'Automatización e IA' : 'Automação e IA', link: `${prefix}/features/automation` }
        ]
      },
      {
        text: lang === 'en' ? 'CRM & Operations' : lang === 'es' ? 'CRM y operaciones' : 'CRM e Operações',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'CRM & Customers' : lang === 'es' ? 'CRM y clientes' : 'CRM e Clientes', link: `${prefix}/features/crm` },
          { text: lang === 'en' ? 'Tasks' : lang === 'es' ? 'Tareas' : 'Tarefas', link: `${prefix}/features/tasks` },
          { text: lang === 'en' ? 'Schedule' : lang === 'es' ? 'Agenda' : 'Agenda', link: `${prefix}/features/schedule` },
          { text: lang === 'en' ? 'HR / Time Clock' : lang === 'es' ? 'RRHH / Fichaje' : 'RH / Ponto', link: `${prefix}/features/hr` },
          { text: lang === 'en' ? 'Documents' : lang === 'es' ? 'Documentos' : 'Documentos', link: `${prefix}/features/documents` }
        ]
      },
      {
        text: lang === 'en' ? 'Commerce' : lang === 'es' ? 'Comercio' : 'Comércio',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Financial' : lang === 'es' ? 'Financiero' : 'Financeiro', link: `${prefix}/features/financial` },
          { text: lang === 'en' ? 'Customer Billing' : lang === 'es' ? 'Facturación' : 'Cobrança', link: `${prefix}/features/billing` },
          { text: 'POS / PDV', link: `${prefix}/features/pos` },
          { text: 'UTM', link: `${prefix}/features/utm` }
        ]
      },
      {
        text: lang === 'en' ? 'More modules' : lang === 'es' ? 'Más módulos' : 'Mais módulos',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Medical (EMR)' : lang === 'es' ? 'Médico (EMR)' : 'Médico (EMR)', link: `${prefix}/features/medical` },
          { text: lang === 'en' ? 'Reports' : lang === 'es' ? 'Informes' : 'Relatórios', link: `${prefix}/features/reports` },
          { text: lang === 'en' ? 'Partner Portal' : lang === 'es' ? 'Portal del socio' : 'Portal do Parceiro', link: `${prefix}/features/partner` },
          { text: lang === 'en' ? 'Security & API' : lang === 'es' ? 'Seguridad y API' : 'Segurança e API', link: `${prefix}/features/security` }
        ]
      }
    ],
    [`${prefix}/changelog/`]: [
      {
        text: lang === 'en' ? 'Changelog' : lang === 'es' ? 'Changelog' : 'Changelog',
        collapsed: false,
        items: [
          { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Visión General' : 'Visão Geral', link: `${prefix}/changelog/` },
          { text: 'Roadmap', link: `${prefix}/changelog/roadmap` }
        ]
      },
      {
        text: '2026',
        collapsed: false,
        items: [
        {
            text: lang === 'en' ? 'December' : lang === 'es' ? 'Diciembre' : 'Dezembro',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/12/` },
              { text: 'v2026.12.4', link: `${prefix}/changelog/2026/12/2026.12.4` },
              { text: 'v2026.12.3', link: `${prefix}/changelog/2026/12/2026.12.3` },
              { text: 'v2026.12.2', link: `${prefix}/changelog/2026/12/2026.12.2` },
              { text: 'v2026.12.1', link: `${prefix}/changelog/2026/12/2026.12.1` },
            ]
          },
        {
            text: lang === 'en' ? 'November' : lang === 'es' ? 'Noviembre' : 'Novembro',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/11/` },
              { text: 'v2026.11.6', link: `${prefix}/changelog/2026/11/2026.11.6` },
              { text: 'v2026.11.5', link: `${prefix}/changelog/2026/11/2026.11.5` },
              { text: 'v2026.11.4', link: `${prefix}/changelog/2026/11/2026.11.4` },
              { text: 'v2026.11.3', link: `${prefix}/changelog/2026/11/2026.11.3` },
              { text: 'v2026.11.2', link: `${prefix}/changelog/2026/11/2026.11.2` },
              { text: 'v2026.11.1', link: `${prefix}/changelog/2026/11/2026.11.1` },
            ]
          },
        {
            text: lang === 'en' ? 'October' : lang === 'es' ? 'Octubre' : 'Outubro',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/10/` },
              { text: 'v2026.10.36', link: `${prefix}/changelog/2026/10/2026.10.36` },
              { text: 'v2026.10.35', link: `${prefix}/changelog/2026/10/2026.10.35` },
              { text: 'v2026.10.34', link: `${prefix}/changelog/2026/10/2026.10.34` },
              { text: 'v2026.10.33', link: `${prefix}/changelog/2026/10/2026.10.33` },
              { text: 'v2026.10.32', link: `${prefix}/changelog/2026/10/2026.10.32` },
              { text: 'v2026.10.31', link: `${prefix}/changelog/2026/10/2026.10.31` },
              { text: 'v2026.10.30', link: `${prefix}/changelog/2026/10/2026.10.30` },
              { text: 'v2026.10.29', link: `${prefix}/changelog/2026/10/2026.10.29` },
              { text: 'v2026.10.28', link: `${prefix}/changelog/2026/10/2026.10.28` },
              { text: 'v2026.10.27', link: `${prefix}/changelog/2026/10/2026.10.27` },
              { text: 'v2026.10.26', link: `${prefix}/changelog/2026/10/2026.10.26` },
              { text: 'v2026.10.25', link: `${prefix}/changelog/2026/10/2026.10.25` },
              { text: 'v2026.10.24', link: `${prefix}/changelog/2026/10/2026.10.24` },
              { text: 'v2026.10.23', link: `${prefix}/changelog/2026/10/2026.10.23` },
              { text: 'v2026.10.22', link: `${prefix}/changelog/2026/10/2026.10.22` },
              { text: 'v2026.10.21', link: `${prefix}/changelog/2026/10/2026.10.21` },
              { text: 'v2026.10.20', link: `${prefix}/changelog/2026/10/2026.10.20` },
              { text: 'v2026.10.19', link: `${prefix}/changelog/2026/10/2026.10.19` },
              { text: 'v2026.10.18', link: `${prefix}/changelog/2026/10/2026.10.18` },
              { text: 'v2026.10.17', link: `${prefix}/changelog/2026/10/2026.10.17` },
              { text: 'v2026.10.16', link: `${prefix}/changelog/2026/10/2026.10.16` },
              { text: 'v2026.10.15', link: `${prefix}/changelog/2026/10/2026.10.15` },
              { text: 'v2026.10.14', link: `${prefix}/changelog/2026/10/2026.10.14` },
              { text: 'v2026.10.13', link: `${prefix}/changelog/2026/10/2026.10.13` },
              { text: 'v2026.10.12', link: `${prefix}/changelog/2026/10/2026.10.12` },
              { text: 'v2026.10.11', link: `${prefix}/changelog/2026/10/2026.10.11` },
              { text: 'v2026.10.10', link: `${prefix}/changelog/2026/10/2026.10.10` },
              { text: 'v2026.10.9', link: `${prefix}/changelog/2026/10/2026.10.9` },
              { text: 'v2026.10.8', link: `${prefix}/changelog/2026/10/2026.10.8` },
              { text: 'v2026.10.7', link: `${prefix}/changelog/2026/10/2026.10.7` },
              { text: 'v2026.10.6', link: `${prefix}/changelog/2026/10/2026.10.6` },
              { text: 'v2026.10.5', link: `${prefix}/changelog/2026/10/2026.10.5` },
              { text: 'v2026.10.4', link: `${prefix}/changelog/2026/10/2026.10.4` },
              { text: 'v2026.10.3', link: `${prefix}/changelog/2026/10/2026.10.3` },
              { text: 'v2026.10.2', link: `${prefix}/changelog/2026/10/2026.10.2` },
              { text: 'v2026.10.1', link: `${prefix}/changelog/2026/10/2026.10.1` }
            ]
          },
        {
            text: lang === 'en' ? 'September' : lang === 'es' ? 'Septiembre' : 'Setembro',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/09/` },
              { text: 'v2026.9.15', link: `${prefix}/changelog/2026/09/2026.9.15` },
              { text: 'v2026.9.14', link: `${prefix}/changelog/2026/09/2026.9.14` },
              { text: 'v2026.9.13', link: `${prefix}/changelog/2026/09/2026.9.13` },
              { text: 'v2026.9.12', link: `${prefix}/changelog/2026/09/2026.9.12` },
              { text: 'v2026.9.11', link: `${prefix}/changelog/2026/09/2026.9.11` },
              { text: 'v2026.9.10', link: `${prefix}/changelog/2026/09/2026.9.10` },
              { text: 'v2026.9.9', link: `${prefix}/changelog/2026/09/2026.9.9` },
              { text: 'v2026.9.8', link: `${prefix}/changelog/2026/09/2026.9.8` },
              { text: 'v2026.9.7', link: `${prefix}/changelog/2026/09/2026.9.7` },
              { text: 'v2026.9.6', link: `${prefix}/changelog/2026/09/2026.9.6` },
              { text: 'v2026.9.5', link: `${prefix}/changelog/2026/09/2026.9.5` },
              { text: 'v2026.9.4', link: `${prefix}/changelog/2026/09/2026.9.4` },
              { text: 'v2026.9.3', link: `${prefix}/changelog/2026/09/2026.9.3` },
              { text: 'v2026.9.2', link: `${prefix}/changelog/2026/09/2026.9.2` },
              { text: 'v2026.9.1', link: `${prefix}/changelog/2026/09/2026.9.1` }
            ]
          },
        {
            text: lang === 'en' ? 'August' : lang === 'es' ? 'Agosto' : 'Agosto',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/08/` },
              { text: 'v2026.8.25', link: `${prefix}/changelog/2026/08/2026.8.25` },
              { text: 'v2026.8.24', link: `${prefix}/changelog/2026/08/2026.8.24` },
              { text: 'v2026.8.23', link: `${prefix}/changelog/2026/08/2026.8.23` },
              { text: 'v2026.8.22', link: `${prefix}/changelog/2026/08/2026.8.22` },
              { text: 'v2026.8.21', link: `${prefix}/changelog/2026/08/2026.8.21` },
              { text: 'v2026.8.20', link: `${prefix}/changelog/2026/08/2026.8.20` },
              { text: 'v2026.8.19', link: `${prefix}/changelog/2026/08/2026.8.19` },
              { text: 'v2026.8.18', link: `${prefix}/changelog/2026/08/2026.8.18` },
              { text: 'v2026.8.17', link: `${prefix}/changelog/2026/08/2026.8.17` },
              { text: 'v2026.8.16', link: `${prefix}/changelog/2026/08/2026.8.16` },
              { text: 'v2026.8.15', link: `${prefix}/changelog/2026/08/2026.8.15` },
              { text: 'v2026.8.14', link: `${prefix}/changelog/2026/08/2026.8.14` },
              { text: 'v2026.8.13', link: `${prefix}/changelog/2026/08/2026.8.13` },
              { text: 'v2026.8.12', link: `${prefix}/changelog/2026/08/2026.8.12` },
              { text: 'v2026.8.11', link: `${prefix}/changelog/2026/08/2026.8.11` },
              { text: 'v2026.8.10', link: `${prefix}/changelog/2026/08/2026.8.10` },
              { text: 'v2026.8.9', link: `${prefix}/changelog/2026/08/2026.8.9` },
              { text: 'v2026.8.8', link: `${prefix}/changelog/2026/08/2026.8.8` },
              { text: 'v2026.8.7', link: `${prefix}/changelog/2026/08/2026.8.7` },
              { text: 'v2026.8.6', link: `${prefix}/changelog/2026/08/2026.8.6` },
              { text: 'v2026.8.5', link: `${prefix}/changelog/2026/08/2026.8.5` },
              { text: 'v2026.8.4', link: `${prefix}/changelog/2026/08/2026.8.4` },
              { text: 'v2026.8.3', link: `${prefix}/changelog/2026/08/2026.8.3` },
              { text: 'v2026.8.2', link: `${prefix}/changelog/2026/08/2026.8.2` },
              { text: 'v2026.8.1', link: `${prefix}/changelog/2026/08/2026.8.1` }
            ]
          },
          {
            text: lang === 'en' ? 'July' : lang === 'es' ? 'Julio' : 'Julho',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/07/` },
              { text: 'v2026.7.20', link: `${prefix}/changelog/2026/07/2026.7.20` },
              { text: 'v2026.7.19', link: `${prefix}/changelog/2026/07/2026.7.19` },
              { text: 'v2026.7.18', link: `${prefix}/changelog/2026/07/2026.7.18` },
              { text: 'v2026.7.17', link: `${prefix}/changelog/2026/07/2026.7.17` },
              { text: 'v2026.7.16', link: `${prefix}/changelog/2026/07/2026.7.16` },
              { text: 'v2026.7.15', link: `${prefix}/changelog/2026/07/2026.7.15` },
              { text: 'v2026.7.14', link: `${prefix}/changelog/2026/07/2026.7.14` },
              { text: 'v2026.7.13', link: `${prefix}/changelog/2026/07/2026.7.13` },
              { text: 'v2026.7.12', link: `${prefix}/changelog/2026/07/2026.7.12` },
              { text: 'v2026.7.11', link: `${prefix}/changelog/2026/07/2026.7.11` },
              { text: 'v2026.7.10', link: `${prefix}/changelog/2026/07/2026.7.10` },
              { text: 'v2026.7.9', link: `${prefix}/changelog/2026/07/2026.7.9` },
              { text: 'v2026.7.8', link: `${prefix}/changelog/2026/07/2026.7.8` },
              { text: 'v2026.7.7', link: `${prefix}/changelog/2026/07/2026.7.7` },
              { text: 'v2026.7.6', link: `${prefix}/changelog/2026/07/2026.7.6` },
              { text: 'v2026.7.5', link: `${prefix}/changelog/2026/07/2026.7.5` },
              { text: 'v2026.7.4', link: `${prefix}/changelog/2026/07/2026.7.4` },
              { text: 'v2026.7.3', link: `${prefix}/changelog/2026/07/2026.7.3` },
              { text: 'v2026.7.2', link: `${prefix}/changelog/2026/07/2026.7.2` },
              { text: 'v2026.7.1', link: `${prefix}/changelog/2026/07/2026.7.1` }
            ]
          },
          {
            text: lang === 'en' ? 'June' : lang === 'es' ? 'Junio' : 'Junho',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/06/` },
              { text: 'v2026.6.14', link: `${prefix}/changelog/2026/06/2026.6.14` },
              { text: 'v2026.6.13', link: `${prefix}/changelog/2026/06/2026.6.13` },
              { text: 'v2026.6.12', link: `${prefix}/changelog/2026/06/2026.6.12` },
              { text: 'v2026.6.11', link: `${prefix}/changelog/2026/06/2026.6.11` },
              { text: 'v2026.6.10', link: `${prefix}/changelog/2026/06/2026.6.10` },
              { text: 'v2026.6.9', link: `${prefix}/changelog/2026/06/2026.6.9` },
              { text: 'v2026.6.8', link: `${prefix}/changelog/2026/06/2026.6.8` },
              { text: 'v2026.6.7', link: `${prefix}/changelog/2026/06/2026.6.7` },
              { text: 'v2026.6.6', link: `${prefix}/changelog/2026/06/2026.6.6` },
              { text: 'v2026.6.5', link: `${prefix}/changelog/2026/06/2026.6.5` },
              { text: 'v2026.6.4', link: `${prefix}/changelog/2026/06/2026.6.4` },
              { text: 'v2026.6.3', link: `${prefix}/changelog/2026/06/2026.6.3` },
              { text: 'v2026.6.2', link: `${prefix}/changelog/2026/06/2026.6.2` },
              { text: 'v2026.6.1', link: `${prefix}/changelog/2026/06/2026.6.1` }
            ]
          },
          {
          text: lang === 'en' ? 'May' : lang === 'es' ? 'Mayo' : 'Maio',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/05/` },
              { text: 'v2026.5.6', link: `${prefix}/changelog/2026/05/2026.5.6` },
              { text: 'v2026.5.5', link: `${prefix}/changelog/2026/05/2026.5.5` },
              { text: 'v2026.5.4', link: `${prefix}/changelog/2026/05/2026.5.4` },
              { text: 'v2026.5.3', link: `${prefix}/changelog/2026/05/2026.5.3` },
              { text: 'v2026.5.2', link: `${prefix}/changelog/2026/05/2026.5.2` },
              { text: 'v2026.5.1', link: `${prefix}/changelog/2026/05/2026.5.1` }
            ]
          },
          {
            text: lang === 'en' ? 'April' : lang === 'es' ? 'Abril' : 'Abril',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/04/` },
              { text: 'v2026.4.10', link: `${prefix}/changelog/2026/04/2026.4.10` },
              { text: 'v2026.4.9', link: `${prefix}/changelog/2026/04/2026.4.9` },
              { text: 'v2026.4.8', link: `${prefix}/changelog/2026/04/2026.4.8` },
              { text: 'v2026.4.7', link: `${prefix}/changelog/2026/04/2026.4.7` },
              { text: 'v2026.4.6', link: `${prefix}/changelog/2026/04/2026.4.6` },
              { text: 'v2026.4.5', link: `${prefix}/changelog/2026/04/2026.4.5` },
              { text: 'v2026.4.4', link: `${prefix}/changelog/2026/04/2026.4.4` },
              { text: 'v2026.4.3', link: `${prefix}/changelog/2026/04/2026.4.3` },
              { text: 'v2026.4.2', link: `${prefix}/changelog/2026/04/2026.4.2` },
              { text: 'v2026.4.1', link: `${prefix}/changelog/2026/04/2026.4.1` }
            ]
          },
          {
            text: lang === 'en' ? 'March' : lang === 'es' ? 'Marzo' : 'Março',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/03/` },
              { text: 'v2026.3.9', link: `${prefix}/changelog/2026/03/2026.3.9` },
              { text: 'v2026.3.8', link: `${prefix}/changelog/2026/03/2026.3.8` },
              { text: 'v2026.3.7', link: `${prefix}/changelog/2026/03/2026.3.7` },
              { text: 'v2026.3.6', link: `${prefix}/changelog/2026/03/2026.3.6` },
              { text: 'v2026.3.5', link: `${prefix}/changelog/2026/03/2026.3.5` },
              { text: 'v2026.3.4', link: `${prefix}/changelog/2026/03/2026.3.4` },
              { text: 'v2026.3.3', link: `${prefix}/changelog/2026/03/2026.3.3` },
              { text: 'v2026.3.2', link: `${prefix}/changelog/2026/03/2026.3.2` },
              { text: 'v2026.3.1', link: `${prefix}/changelog/2026/03/2026.3.1` }
            ]
          },
          {
            text: lang === 'en' ? 'February' : lang === 'es' ? 'Febrero' : 'Fevereiro',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/02/` },
              { text: 'v2026.2.8', link: `${prefix}/changelog/2026/02/2026.2.8` },
              { text: 'v2026.2.7', link: `${prefix}/changelog/2026/02/2026.2.7` },
              { text: 'v2026.2.6', link: `${prefix}/changelog/2026/02/2026.2.6` },
              { text: 'v2026.2.5', link: `${prefix}/changelog/2026/02/2026.2.5` },
              { text: 'v2026.2.4', link: `${prefix}/changelog/2026/02/2026.2.4` },
              { text: 'v2026.2.3', link: `${prefix}/changelog/2026/02/2026.2.3` },
              { text: 'v2026.2.2', link: `${prefix}/changelog/2026/02/2026.2.2` },
              { text: 'v2026.2.1', link: `${prefix}/changelog/2026/02/2026.2.1` }
            ]
          },
          {
            text: lang === 'en' ? 'January' : lang === 'es' ? 'Enero' : 'Janeiro',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2026/01/` },
              { text: 'v2026.1.2', link: `${prefix}/changelog/2026/01/2026.1.2` },
              { text: 'v2026.1.1', link: `${prefix}/changelog/2026/01/2026.1.1` }
            ]
          }
        ]
      },
      {
        text: '2025',
        collapsed: true,
        items: [
          {
            text: lang === 'en' ? 'December' : lang === 'es' ? 'Diciembre' : 'Dezembro',
            collapsed: false,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2025/12/` },
              { text: 'v2025.12.11', link: `${prefix}/changelog/2025/12/2025.12.11` },
              { text: 'v2025.12.10', link: `${prefix}/changelog/2025/12/2025.12.10` },
              { text: 'v2025.12.9', link: `${prefix}/changelog/2025/12/2025.12.9` },
              { text: 'v2025.12.8', link: `${prefix}/changelog/2025/12/2025.12.8` },
              { text: 'v2025.12.7', link: `${prefix}/changelog/2025/12/2025.12.7` },
              { text: 'v2025.12.6', link: `${prefix}/changelog/2025/12/2025.12.6` },
              { text: 'v2025.12.5', link: `${prefix}/changelog/2025/12/2025.12.5` },
              { text: 'v2025.12.4', link: `${prefix}/changelog/2025/12/2025.12.4` },
              { text: 'v2025.12.3', link: `${prefix}/changelog/2025/12/2025.12.3` },
              { text: 'v2025.12.2', link: `${prefix}/changelog/2025/12/2025.12.2` },
              { text: 'v2025.12.1', link: `${prefix}/changelog/2025/12/2025.12.1` }
            ]
          },
          {
            text: lang === 'en' ? 'November' : lang === 'es' ? 'Noviembre' : 'Novembro',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2025/11/` },
              { text: 'v2025.11.14', link: `${prefix}/changelog/2025/11/2025.11.14` },
              { text: 'v2025.11.13', link: `${prefix}/changelog/2025/11/2025.11.13` },
              { text: 'v2025.11.12', link: `${prefix}/changelog/2025/11/2025.11.12` },
              { text: 'v2025.11.11', link: `${prefix}/changelog/2025/11/2025.11.11` },
              { text: 'v2025.11.10', link: `${prefix}/changelog/2025/11/2025.11.10` },
              { text: 'v2025.11.9', link: `${prefix}/changelog/2025/11/2025.11.9` },
              { text: 'v2025.11.8', link: `${prefix}/changelog/2025/11/2025.11.8` },
              { text: 'v2025.11.7', link: `${prefix}/changelog/2025/11/2025.11.7` },
              { text: 'v2025.11.6', link: `${prefix}/changelog/2025/11/2025.11.6` },
              { text: 'v2025.11.5', link: `${prefix}/changelog/2025/11/2025.11.5` },
              { text: 'v2025.11.4', link: `${prefix}/changelog/2025/11/2025.11.4` },
              { text: 'v2025.11.3', link: `${prefix}/changelog/2025/11/2025.11.3` },
              { text: 'v2025.11.2', link: `${prefix}/changelog/2025/11/2025.11.2` },
              { text: 'v2025.11.1', link: `${prefix}/changelog/2025/11/2025.11.1` }
            ]
          },
          {
            text: lang === 'en' ? 'October' : lang === 'es' ? 'Octubre' : 'Outubro',
            collapsed: true,
            items: [
              { text: lang === 'en' ? 'Overview' : lang === 'es' ? 'Resumen' : 'Resumo', link: `${prefix}/changelog/2025/10/` },
              { text: 'v2025.10.5', link: `${prefix}/changelog/2025/10/2025.10.5` },
              { text: 'v2025.10.4', link: `${prefix}/changelog/2025/10/2025.10.4` },
              { text: 'v2025.10.3', link: `${prefix}/changelog/2025/10/2025.10.3` },
              { text: 'v2025.10.2', link: `${prefix}/changelog/2025/10/2025.10.2` },
              { text: 'v2025.10.1', link: `${prefix}/changelog/2025/10/2025.10.1` }
            ]
          }
        ]
      }
    ]
  }
}

export default defineConfig({
  title: "Interflow Docs",
  description: "Documentação oficial da plataforma Interflow - Atendimento multicanal e CRM",
  
  vite: {
  resolve: {
  alias: {
  '@fontsource-variable/geist': resolve(docsRoot, 'node_modules/@fontsource-variable/geist/index.css'),
  '@fontsource-variable/geist-mono': resolve(docsRoot, 'node_modules/@fontsource-variable/geist-mono/index.css'),
  },
  },
  server: {
  fs: {
  allow: [docsRoot],
  },
  },
  },
  
  // Configuração do Sitemap
  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => {
      // Adiciona prioridade baseada no tipo de página
      return items.map(item => {
        // Páginas principais têm maior prioridade
        if (item.url === '' || item.url === 'en/' || item.url === 'es/') {
          item.priority = 1.0
        } else if (item.url.includes('/guide/')) {
          item.priority = 0.8
        } else if (item.url.includes('/api/')) {
          item.priority = 0.7
        } else if (item.url.includes('/changelog/')) {
          item.priority = 0.5
        } else {
          item.priority = 0.6
        }
        return item
      })
    }
  },
  
  head: [
    // Favicon
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    
    // Meta tags básicas
    ['meta', { name: 'theme-color', content: '#6366f1' }],
    ['meta', { name: 'author', content: 'Interflow' }],
    ['meta', { name: 'keywords', content: 'interflow, atendimento, multicanal, crm, whatsapp, instagram, facebook, automação, chatbot, documentação' }],
    
    // Open Graph
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Interflow Docs' }],
    ['meta', { property: 'og:title', content: 'Interflow Docs - Documentação Oficial' }],
    ['meta', { property: 'og:description', content: 'Documentação oficial da plataforma Interflow - Atendimento multicanal e CRM' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-image.svg` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:url', content: SITE_URL }],
    ['meta', { property: 'og:locale', content: 'pt_BR' }],
    ['meta', { property: 'og:locale:alternate', content: 'en_US' }],
    ['meta', { property: 'og:locale:alternate', content: 'es_ES' }],
    
    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@interflow_chat' }],
    ['meta', { name: 'twitter:title', content: 'Interflow Docs - Documentação Oficial' }],
    ['meta', { name: 'twitter:description', content: 'Documentação oficial da plataforma Interflow - Atendimento multicanal e CRM' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-image.svg` }],
    
    // Canonical e alternates para idiomas
    ['link', { rel: 'canonical', href: SITE_URL }],
    
    // Verificação de propriedade (adicione seus códigos aqui quando necessário)
    // ['meta', { name: 'google-site-verification', content: 'SEU_CODIGO_GOOGLE' }],
    // ['meta', { name: 'msvalidate.01', content: 'SEU_CODIGO_BING' }],
  ],

  locales: {
    root: {
      label: 'Português',
      lang: 'pt-BR',
      title: 'Interflow Docs',
      description: 'Documentação oficial da plataforma Interflow',
      themeConfig: {
        nav: [
          { text: 'Início', link: '/' },
          { text: 'Guia', link: '/guide/introduction' },
          { text: 'API', link: '/api/' },
          { text: 'Recursos', link: '/features/' },
          { text: 'Changelog', link: '/changelog/' }
        ],
        sidebar: getSidebar(),
        footer: {
          message: 'Documentação em constante atualização',
          copyright: 'Copyright © 2024-presente Interflow'
        },
        docFooter: {
          prev: 'Anterior',
          next: 'Próximo'
        },
        outline: {
          label: 'Nesta página'
        },
        lastUpdated: {
          text: 'Atualizado em',
          formatOptions: {
            dateStyle: 'short',
            timeStyle: 'medium'
          }
        },
        returnToTopLabel: 'Voltar ao topo',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Tema',
        lightModeSwitchTitle: 'Mudar para tema claro',
        darkModeSwitchTitle: 'Mudar para tema escuro',
        editLink: {
          pattern: 'https://github.com/rodrigooliver/interflow_docs/edit/main/:path',
          text: 'Editar esta página'
        }
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      title: 'Interflow Docs',
      description: 'Official documentation for the Interflow platform',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Guide', link: '/en/guide/introduction' },
          { text: 'API', link: '/en/api/' },
          { text: 'Features', link: '/en/features/' },
          { text: 'Changelog', link: '/en/changelog/' }
        ],
        sidebar: getSidebar('en'),
        footer: {
          message: 'Documentation constantly being updated',
          copyright: 'Copyright © 2024-present Interflow'
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next'
        },
        outline: {
          label: 'On this page'
        },
        editLink: {
          pattern: 'https://github.com/rodrigooliver/interflow_docs/edit/main/:path',
          text: 'Edit this page'
        }
      }
    },
    es: {
      label: 'Español',
      lang: 'es',
      link: '/es/',
      title: 'Interflow Docs',
      description: 'Documentación oficial de la plataforma Interflow',
      themeConfig: {
        nav: [
          { text: 'Inicio', link: '/es/' },
          { text: 'Guía', link: '/es/guide/introduction' },
          { text: 'API', link: '/es/api/' },
          { text: 'Recursos', link: '/es/features/' },
          { text: 'Changelog', link: '/es/changelog/' }
        ],
        sidebar: getSidebar('es'),
        footer: {
          message: 'Documentación en constante actualización',
          copyright: 'Copyright © 2024-presente Interflow'
        },
        docFooter: {
          prev: 'Anterior',
          next: 'Siguiente'
        },
        outline: {
          label: 'En esta página'
        },
        editLink: {
          pattern: 'https://github.com/rodrigooliver/interflow_docs/edit/main/:path',
          text: 'Editar esta página'
        }
      }
    }
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Interflow',
    
    socialLinks: [
      { icon: 'instagram', link: 'https://www.instagram.com/interflow.chat' },
      { 
        icon: { 
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8.03 8.03 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97H10.09c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.65 15.65 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"/></svg>' 
        }, 
        link: 'https://www.interflow.chat',
        ariaLabel: 'Website'
      },
      { icon: 'whatsapp', link: 'https://wa.me/5519996003991?text=Olá,%20estava%20navegando%20na%20documentação%20do%20Interflow%20e%20gostaria%20de%20saber%20mais.' }
    ],

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          searchOptions: {
            prefix: true,
            fuzzy: 0.2,
            boost: { title: 4, text: 1 },
          },
        },
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Pesquisar',
                buttonAriaLabel: 'Pesquisar'
              },
              modal: {
                noResultsText: 'Nenhum resultado encontrado',
                resetButtonTitle: 'Limpar pesquisa',
                footer: {
                  selectText: 'para selecionar',
                  navigateText: 'para navegar'
                }
              }
            }
          },
          en: {
            translations: {
              button: {
                buttonText: 'Search',
                buttonAriaLabel: 'Search'
              },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Clear search'
              }
            }
          },
          es: {
            translations: {
              button: {
                buttonText: 'Buscar',
                buttonAriaLabel: 'Buscar'
              },
              modal: {
                noResultsText: 'Sin resultados',
                resetButtonTitle: 'Limpiar búsqueda'
              }
            }
          }
        }
      }
    }
  },

  lastUpdated: true,
  cleanUrls: true,
  
  // Ignora links para páginas que ainda não existem
  ignoreDeadLinks: true,
  
  markdown: {
    lineNumbers: true,
    image: {
      lazyLoading: true
    }
  }
})
