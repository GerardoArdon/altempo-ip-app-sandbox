/**
 * Order Status Enum - ordered by execution flow
 *
 * Phase 1: Conceptualization
 * Phase 2: Musician selection & scouting
 * Phase 3: Logistics proposal
 * Phase 4: Confirmation & execution
 * Phase 5: Post-event
 * Terminal: Cancellation / deletion (can occur at any phase)
 */
export enum OrderStatus {
  // Phase 1: Conceptualization
  CONCEPT_DEFINED = 'CONCEPT_DEFINED',

  // Phase 2: Musician selection & scouting
  MUSICIANS_SELECTED = 'MUSICIANS_SELECTED',
  MUSICIANS_PARTIALLY_ACCEPTED = 'MUSICIANS_PARTIALLY_ACCEPTED',
  MUSICIANS_ACCEPTED = 'MUSICIANS_ACCEPTED',
  MUSICIANS_REJECTED = 'MUSICIANS_REJECTED',
  SCOUTING_INITIATED = 'SCOUTING_INITIATED',

  // Phase 3: Logistics proposal
  LOGISTICS_PROPOSAL_SENT = 'LOGISTICS_PROPOSAL_SENT',
  LOGISTICS_PROPOSAL_ACCEPTED = 'LOGISTICS_PROPOSAL_ACCEPTED',
  LOGISTICS_PROPOSAL_REJECTED = 'LOGISTICS_PROPOSAL_REJECTED',

  // Phase 4: Confirmation & execution
  ORDER_CONFIRMED = 'ORDER_CONFIRMED',
  PAYMENTS_PENDING = 'PAYMENTS_PENDING',
  CHECKLIST_IN_PROGRESS = 'CHECKLIST_IN_PROGRESS',
  EVENT_EXECUTING = 'EVENT_EXECUTING',
  ORDER_COMPLETED = 'ORDER_COMPLETED',

  // Phase 5: Post-event
  POST_EVENT_FEEDBACK_PENDING = 'POST_EVENT_FEEDBACK_PENDING',
  POST_EVENT_FEEDBACK_RECEIVED = 'POST_EVENT_FEEDBACK_RECEIVED',
  ORDER_CLOSED = 'ORDER_CLOSED',

  // Terminal states (can occur at any phase)
  ORDER_CANCELLED = 'ORDER_CANCELLED',
  ORDER_DELETED = 'ORDER_DELETED',
}

export type OrderStatusType = `${OrderStatus}`

// Priority dictionary for status comparison (ordered by execution flow)
export const ORDER_STATUS_PRIORITY: Record<string, number> = {
  // Phase 1
  [OrderStatus.CONCEPT_DEFINED]: 1,
  // Phase 2
  [OrderStatus.MUSICIANS_SELECTED]: 2,
  [OrderStatus.MUSICIANS_PARTIALLY_ACCEPTED]: 2,
  [OrderStatus.MUSICIANS_ACCEPTED]: 2,
  [OrderStatus.MUSICIANS_REJECTED]: 2,
  [OrderStatus.SCOUTING_INITIATED]: 3,
  // Phase 3
  [OrderStatus.LOGISTICS_PROPOSAL_SENT]: 4,
  [OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED]: 5,
  [OrderStatus.LOGISTICS_PROPOSAL_REJECTED]: 5,
  // Phase 4
  [OrderStatus.ORDER_CONFIRMED]: 6,
  [OrderStatus.PAYMENTS_PENDING]: 6,
  [OrderStatus.CHECKLIST_IN_PROGRESS]: 7,
  [OrderStatus.EVENT_EXECUTING]: 8,
  [OrderStatus.ORDER_COMPLETED]: 9,
  // Phase 5
  [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: 10,
  [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: 11,
  [OrderStatus.ORDER_CLOSED]: 12,
  // Terminal
  [OrderStatus.ORDER_CANCELLED]: 0,
  [OrderStatus.ORDER_DELETED]: 0,
}

export function isStatusOrGreater(currentStatus: string, evaluateStatus: string): boolean {
  const currentValue = Number(ORDER_STATUS_PRIORITY[currentStatus]);
  const evaluateValue = Number(ORDER_STATUS_PRIORITY[evaluateStatus]);
  if (isNaN(currentValue) || isNaN(evaluateValue)) return false;
  return currentValue >= evaluateValue;
}

// Display labels for client app (ordered by execution flow)
export const ORDER_STATUS_LABELS: Record<string, string> = {
  // Phase 1
  [OrderStatus.CONCEPT_DEFINED]: 'Conceptualización',
  // Phase 2
  [OrderStatus.MUSICIANS_SELECTED]: 'Músicos seleccionados',
  [OrderStatus.MUSICIANS_PARTIALLY_ACCEPTED]: 'Músicos parcialmente aceptados',
  [OrderStatus.MUSICIANS_ACCEPTED]: 'Músicos aceptados',
  [OrderStatus.MUSICIANS_REJECTED]: 'Músicos rechazados',
  [OrderStatus.SCOUTING_INITIATED]: 'Scouting iniciado',
  // Phase 3
  [OrderStatus.LOGISTICS_PROPOSAL_SENT]: 'Propuesta enviada',
  [OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED]: 'Propuesta aprobada',
  [OrderStatus.LOGISTICS_PROPOSAL_REJECTED]: 'Propuesta rechazada',
  // Phase 4
  [OrderStatus.ORDER_CONFIRMED]: 'Confirmada',
  [OrderStatus.PAYMENTS_PENDING]: 'Pago pendiente',
  [OrderStatus.CHECKLIST_IN_PROGRESS]: 'Checklist en progreso',
  [OrderStatus.EVENT_EXECUTING]: 'En ejecución',
  [OrderStatus.ORDER_COMPLETED]: 'Completada',
  // Phase 5
  [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: 'Feedback pendiente',
  [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: 'Feedback recibido',
  [OrderStatus.ORDER_CLOSED]: 'Cerrada',
  // Terminal
  [OrderStatus.ORDER_CANCELLED]: 'Cancelada',
  [OrderStatus.ORDER_DELETED]: 'Eliminada',
}

// Tailwind chip styles per status (ordered by execution flow)
export const ORDER_STATUS_CHIP_STYLES: Record<string, string> = {
  // Phase 4
  [OrderStatus.ORDER_CONFIRMED]: 'bg-emerald-100 text-emerald-600',
  [OrderStatus.CHECKLIST_IN_PROGRESS]: 'bg-yellow-100 text-yellow-700',
  [OrderStatus.EVENT_EXECUTING]: 'bg-green-100 text-green-700',
  [OrderStatus.ORDER_COMPLETED]: 'bg-blue-100 text-blue-600',
  // Phase 5
  [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: 'bg-orange-100 text-orange-600',
  [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: 'bg-indigo-100 text-indigo-600',
  [OrderStatus.ORDER_CLOSED]: 'bg-gray-200 text-gray-600',
  // Terminal
  [OrderStatus.ORDER_CANCELLED]: 'bg-red-100 text-red-600',
  [OrderStatus.ORDER_DELETED]: 'bg-red-200 text-red-700',
}

export const ORDER_STATUS_CHIP_DEFAULT = 'bg-purple-100 text-purple-600'

// Visibility: which statuses show a WhatsNext card (ordered by execution flow)
export const ORDER_STATUS_VISIBILITY: Record<string, boolean> = {
  // Phase 1
  [OrderStatus.CONCEPT_DEFINED]: true,
  // Phase 2
  [OrderStatus.MUSICIANS_SELECTED]: true,
  [OrderStatus.SCOUTING_INITIATED]: true,
  // Phase 3
  [OrderStatus.LOGISTICS_PROPOSAL_SENT]: false,
  [OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED]: true,
  [OrderStatus.LOGISTICS_PROPOSAL_REJECTED]: true,
  // Phase 4
  [OrderStatus.ORDER_CONFIRMED]: true,
  [OrderStatus.CHECKLIST_IN_PROGRESS]: true,
  [OrderStatus.EVENT_EXECUTING]: true,
  [OrderStatus.ORDER_COMPLETED]: false,
  // Phase 5
  [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: false,
  [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: false,
  // Terminal
  [OrderStatus.ORDER_CANCELLED]: false,
}

// Action titles for WhatsNext cards (ordered by execution flow)
export const ORDER_STATUS_ACTION_TITLES: Record<string, string> = {
  // Phase 1
  [OrderStatus.CONCEPT_DEFINED]: 'Completar briefing',
  // Phase 2
  [OrderStatus.MUSICIANS_SELECTED]: 'Ver recomendaciones',
  [OrderStatus.SCOUTING_INITIATED]: 'Ver scouting',
  // Phase 3
  [OrderStatus.LOGISTICS_PROPOSAL_SENT]: '',
  [OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED]: 'Ajustar estrategia',
  [OrderStatus.LOGISTICS_PROPOSAL_REJECTED]: 'Ajustar estrategia',
  // Phase 4
  [OrderStatus.ORDER_CONFIRMED]: 'Revisar scouting',
  [OrderStatus.CHECKLIST_IN_PROGRESS]: 'Ver progreso',
  [OrderStatus.EVENT_EXECUTING]: 'Ver detalle',
  [OrderStatus.ORDER_COMPLETED]: '',
  // Phase 5
  [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: '',
  [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: '',
  // Terminal
  [OrderStatus.ORDER_CANCELLED]: '',
}

// Descriptions for WhatsNext cards (ordered by execution flow)
export const ORDER_STATUS_DESCRIPTIONS: Record<string, string> = {
  // Phase 1
  [OrderStatus.CONCEPT_DEFINED]: 'Responde unas breves preguntas y obtén tu plan musical ideal.',
  // Phase 2
  [OrderStatus.MUSICIANS_SELECTED]: 'Encontramos músicos con alta probabilidad de éxito para tu proyecto.',
  [OrderStatus.SCOUTING_INITIATED]: 'Estamos buscando las mejores opciones para tu evento.',
  // Phase 3
  [OrderStatus.LOGISTICS_PROPOSAL_SENT]: '',
  [OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED]: 'Personaliza tu estrategia antes de confirmarla (precios resultado scouting) ',
  [OrderStatus.LOGISTICS_PROPOSAL_REJECTED]: 'Personaliza tu estrategia antes de confirmarla (precios resultado scouting) ',
  // Phase 4
  [OrderStatus.ORDER_CONFIRMED]: 'Músicos confirmados. Iniciamos scouting logístico.',
  [OrderStatus.CHECKLIST_IN_PROGRESS]: 'Consulta el avance de tu experiencia en tiempo real (checklist de ensayos, pruebas de sonido, llegada puntual, etc.). ',
  [OrderStatus.EVENT_EXECUTING]: '¡Tu evento está por comenzar!',
  [OrderStatus.ORDER_COMPLETED]: '',
  // Phase 5
  [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: '',
  [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: '',
  // Terminal
  [OrderStatus.ORDER_CANCELLED]: '',
}

// Simplified status label helper
export const labelStatusOrder = (status: string): string => {
  if (status === OrderStatus.CONCEPT_DEFINED) return 'Activo'
  return 'Finalizado'
}
