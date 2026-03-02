import { Link } from 'react-router-dom'
import { Box, Buttons } from '@/components'
import { OrderStatus } from '@/enums/orderStatus.enum'

interface WhatsNextMusicianProps {
  dataOrder: {
    status: string
    order_number: string
  }
}

interface StatusConfig {
  title: string
  description: string
  actionLabel?: string
  actionHref?: string
}

const WhatsNextMusician = ({ dataOrder }: WhatsNextMusicianProps) => {
  const getConfig = (): StatusConfig | null => {
    switch (dataOrder.status) {
      // Phase 1
      case OrderStatus.CONCEPT_DEFINED:
        return {
          title: 'Concepto en revisión',
          description: 'El organizador está definiendo los detalles del evento.',
        }

      // Phase 2
      case OrderStatus.MUSICIANS_SELECTED:
        return {
          title: 'Invitación recibida',
          description: 'Has sido seleccionado para este evento. Dirígete a la sección de músico asignado y confirma tu participación.',
        }
      case OrderStatus.MUSICIANS_PARTIALLY_ACCEPTED:
        return {
          title: 'Confirmación parcial',
          description: 'Algunos músicos ya confirmaron. Dirígete a la sección de músico asignado y confirma tu participación.',
        }
      case OrderStatus.MUSICIANS_ACCEPTED:
        return {
          title: 'Participación confirmada',
          description: 'Todos los músicos confirmaron. El equipo de producción está organizando la logística.',
        }
      case OrderStatus.MUSICIANS_REJECTED:
        return {
          title: 'Invitación declinada',
          description: 'La invitación fue declinada. El organizador buscará nuevos músicos.',
        }
      case OrderStatus.SCOUTING_INITIATED:
        return {
          title: 'Scouting en curso',
          description: 'El equipo está evaluando el lugar del evento y organizando la logística.',
        }

      // Phase 3
      case OrderStatus.LOGISTICS_PROPOSAL_SENT:
        return {
          title: 'Propuesta enviada',
          description: 'La propuesta de logística fue enviada al cliente. Esperando aprobación.',
        }
      case OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED:
        return {
          title: 'Propuesta aceptada',
          description: 'El cliente aceptó la propuesta. El evento está próximo a confirmarse.',
        }
      case OrderStatus.LOGISTICS_PROPOSAL_REJECTED:
        return {
          title: 'Propuesta en revisión',
          description: 'La propuesta necesita ajustes. El equipo está trabajando en una nueva versión.',
        }

      // Phase 4
      case OrderStatus.ORDER_CONFIRMED:
        return {
          title: 'Evento confirmado',
          description: 'El evento está confirmado. Prepárate para la fecha del evento.',
        }
      case OrderStatus.PAYMENTS_PENDING:
        return {
          title: 'Pagos en proceso',
          description: 'Se están procesando los pagos. El evento sigue confirmado.',
        }
      case OrderStatus.CHECKLIST_IN_PROGRESS:
        return {
          title: 'Checklist en progreso',
          description: 'El checklist pre-evento está en marcha. Revisa que todo esté listo.',
          actionLabel: 'Ver checklist',
          actionHref: `/order?id=${dataOrder.order_number}&view=checkin`,
        }
      case OrderStatus.EVENT_EXECUTING:
        return {
          title: 'Evento en curso',
          description: 'El evento está en ejecución. Completa las tareas asignadas en el checklist.',
          actionLabel: 'Ver checklist',
          actionHref: `/order?id=${dataOrder.order_number}&view=checkin`,
        }
      case OrderStatus.ORDER_COMPLETED:
        return {
          title: 'Evento completado',
          description: 'El evento finalizó exitosamente. Gracias por tu participación.',
        }

      // Phase 5
      case OrderStatus.POST_EVENT_FEEDBACK_PENDING:
        return {
          title: 'Feedback pendiente',
          description: 'El cliente está evaluando el evento.',
        }
      case OrderStatus.POST_EVENT_FEEDBACK_RECEIVED:
        return {
          title: 'Feedback recibido',
          description: 'El cliente envió su evaluación. La orden está en proceso de cierre.',
        }
      case OrderStatus.ORDER_CLOSED:
        return {
          title: 'Orden cerrada',
          description: 'Esta orden ha sido cerrada. No hay acciones pendientes.',
        }

      // Terminal
      case OrderStatus.ORDER_CANCELLED:
        return {
          title: 'Orden cancelada',
          description: 'Esta orden fue cancelada.',
        }
      case OrderStatus.ORDER_DELETED:
        return {
          title: 'Orden eliminada',
          description: 'Esta orden fue eliminada.',
        }

      default:
        return null
    }
  }

  const config = getConfig()
  if (!config) return <div className="mt-4"></div>

  return (
    <div className="py-5">
      <Box style="!border-main-500">
        <div className="md:flex w-full items-center gap-3 md:gap-4">
          <div className={`w-full ${config.actionHref ? 'md:w-7/12' : ''} mb-3 md:mb-0 space-y-1`}>
            <p className="text-xs font-semibold text-main-500 uppercase tracking-wide mb-1">
              Estado del evento
            </p>
            <p className="font-semibold text-gray-800">
              {config.title}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {config.description}
            </p>
          </div>
          {config.actionHref && (
            <div className="w-full md:w-5/12 flex justify-center md:justify-end mt-3 md:mt-0">
              <Link
                to={config.actionHref}
                style={{ display: 'inline-block', textDecoration: 'none' }}
              >
                <Buttons.DefaultButton
                  className="!bg-[#36DCDC] !px-5 !py-3 !w-full md:!w-auto"
                >
                  <span className="paragraph-base">{config.actionLabel}</span>
                </Buttons.DefaultButton>
              </Link>
            </div>
          )}
        </div>
      </Box>
    </div>
  )
}

export default WhatsNextMusician
