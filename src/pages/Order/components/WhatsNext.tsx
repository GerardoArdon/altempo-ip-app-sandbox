// no hooks needed here beyond router and i18n
import { Link } from 'react-router-dom'
import { Box, Buttons } from '@/components'
import { useStepsContext } from '@/contexts/ProviderMenuEvent'
import { useTranslation } from 'react-i18next'
import { stepActions } from '@/components/Steps/stepActions'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'
import { OrderStatus } from '@/enums/orderStatus.enum'
import WhatsNextMusician from './WhatsNextMusician'

interface WhatsNextProps {
  dataOrder: {
    status: string
    path: string
    order_number: string
  }
}

const WhatsNext = ({ dataOrder }: WhatsNextProps) => {
  const { getNextPending } = useStepsContext()
  const { t } = useTranslation('functionality')
  const user = useAuthStore((state) => state.user)
  const isTalentHunter = user?.accountType === AccountTypes.TALENT_HUNTER

  if (!isTalentHunter) return <WhatsNextMusician dataOrder={dataOrder} />

  // Get next pending step and child from context
  const { step: nextStep, nextChildIndex, nextChildSlug } = getNextPending()

  // Build href from step action or route
  const navigationHref = (() => {
    if (!nextStep) return undefined
    // If there is a child-specific action, get the link from stepActions
    if (nextChildSlug && stepActions[nextChildSlug]) {
      const action = stepActions[nextChildSlug]
      if (action.type === 'link' && typeof action.action === 'string') {
        return action.action
      }
    }
    // Fallback: return just the step route
    return nextStep.route
  })()

  // Build CTA text from functionality translations
  const ctaText = (() => {
    if (!nextStep) return undefined
    if (typeof nextChildIndex === 'number') {
      const base = `stepper.${nextStep.key}.child.${nextChildIndex}`
      const action = t(`${base}.action`, { defaultValue: '' })
      return action || t(`${base}.name`)
    }
    // Fallback to step-level action, then step name
    const stepAction = t(`stepper.${nextStep.key}.action`, { defaultValue: '' })
    return stepAction || t(`stepper.${nextStep.key}.name`)
  })()

  // Override: forzar CTA según estado
  const isChecklistInProgress = dataOrder.status === OrderStatus.CHECKLIST_IN_PROGRESS
  const isEventExecuting = dataOrder.status === OrderStatus.EVENT_EXECUTING
  const isFeedbackReceived = dataOrder.status === OrderStatus.POST_EVENT_FEEDBACK_RECEIVED
  const isProposalSent = dataOrder.status === OrderStatus.LOGISTICS_PROPOSAL_SENT
  const isProposalAccepted = dataOrder.status === OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED
  const showChecklist = isChecklistInProgress || isEventExecuting
  const finalCtaText = showChecklist ? t('stepper.execution.child.1.action')
    : isProposalSent ? 'Revisar propuesta'
    : isProposalAccepted ? 'Ir a pago'
    : isFeedbackReceived ? 'Ver mi feedback' : ctaText
  const finalNavigationHref = showChecklist
    ? `/order?id=${dataOrder.order_number}&view=checkin`
    : isProposalSent
      ? `/order?id=${dataOrder.order_number}&view=scouting`
    : isProposalAccepted
      ? `/payment?id=${dataOrder.order_number}`
    : isFeedbackReceived
      ? `/feedback?id=${dataOrder.order_number}`
      : navigationHref

  const isOrderClosed = dataOrder.status === OrderStatus.ORDER_CLOSED

  // Statuses where TH should wait without action
  const isWaitingStatus =
    dataOrder.status === OrderStatus.MUSICIANS_ACCEPTED ||
    dataOrder.status === OrderStatus.MUSICIANS_REJECTED ||
    dataOrder.status === OrderStatus.SCOUTING_INITIATED ||
    dataOrder.status === OrderStatus.ORDER_COMPLETED

  // Determine if CTA should show
  const showCta = !isOrderClosed
    && !isWaitingStatus
    && dataOrder.status !== OrderStatus.ORDER_CANCELLED
    && (showChecklist || isProposalSent || isProposalAccepted || isFeedbackReceived || (nextStep && navigationHref))
    && !(nextStep?.key === 'scouting' && dataOrder.path === 'soundequipment')

  // Get title/description based on status
  const { title, description } = (() => {
    switch (dataOrder.status) {
      // Phase 1
      case OrderStatus.CONCEPT_DEFINED:
        return {
          title: 'Concepto definido',
          description: 'Tu briefing fue registrado. Estamos revisando los detalles para asignar a los mejores músicos.',
        }

      // Phase 2
      case OrderStatus.MUSICIANS_SELECTED:
        return {
          title: 'Músicos seleccionados',
          description: 'Hemos seleccionado músicos para tu evento. Esperando su confirmación.',
        }
      case OrderStatus.MUSICIANS_PARTIALLY_ACCEPTED:
        return {
          title: 'Confirmación parcial',
          description: 'Algunos músicos ya confirmaron su participación. Esperando al resto.',
        }
      case OrderStatus.MUSICIANS_ACCEPTED:
        return {
          title: 'Músicos confirmados',
          description: 'Todos los músicos confirmaron. Espera a que se habilite el scouting para continuar.',
        }
      case OrderStatus.MUSICIANS_REJECTED:
        return {
          title: 'Músicos no disponibles',
          description: 'Los músicos seleccionados no están disponibles. Estamos buscando nuevas opciones.',
        }
      case OrderStatus.SCOUTING_INITIATED:
        return {
          title: 'Scouting en curso',
          description: 'Estamos evaluando el lugar de tu evento para preparar la mejor propuesta.',
        }

      // Phase 3
      case OrderStatus.LOGISTICS_PROPOSAL_SENT:
        return {
          title: 'Propuesta lista',
          description: 'Te enviamos la propuesta de logística. Revísala y apruébala para confirmar tu evento.',
        }
      case OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED:
        return {
          title: 'Propuesta aceptada',
          description: 'Aceptaste la propuesta. Tu evento está próximo a confirmarse.',
        }
      case OrderStatus.LOGISTICS_PROPOSAL_REJECTED:
        return {
          title: 'Propuesta en revisión',
          description: 'Recibimos tus comentarios. Estamos preparando una nueva propuesta ajustada.',
        }

      // Phase 4
      case OrderStatus.ORDER_CONFIRMED:
        return {
          title: 'Evento confirmado',
          description: 'Tu evento está confirmado. Prepárate para la fecha.',
        }
      case OrderStatus.PAYMENTS_PENDING:
        return {
          title: 'Pago pendiente',
          description: 'Tu evento está confirmado. Completa el pago para continuar.',
        }
      case OrderStatus.CHECKLIST_IN_PROGRESS:
        return {
          title: 'Checklist en progreso',
          description: 'El checklist pre-evento está en marcha. Revisa que todo esté en orden.',
        }
      case OrderStatus.EVENT_EXECUTING:
        return {
          title: 'Evento en curso',
          description: 'Tu evento está en ejecución. Sigue el avance en el checklist.',
        }
      case OrderStatus.ORDER_COMPLETED:
        return {
          title: 'Evento completado',
          description: 'Tu evento finalizó exitosamente. Pronto habilitaremos el formulario de feedback para que compartas tu experiencia.',
        }

      // Phase 5
      case OrderStatus.POST_EVENT_FEEDBACK_PENDING:
        return {
          title: 'Feedback pendiente',
          description: 'Tu evento finalizó. Envía tu evaluación para ayudarnos a mejorar.',
        }
      case OrderStatus.POST_EVENT_FEEDBACK_RECEIVED:
        return {
          title: 'Feedback enviado',
          description: 'Tu feedback fue recibido. Estamos procesando el cierre de tu evento.',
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
        return {
          title: t('whatsNext.default.title'),
          description: t('whatsNext.default.description'),
        }
    }
  })()

  return (
    <div className="py-5">
      <Box style="!border-main-500">
        <div className="md:flex w-full items-center gap-3 md:gap-4">
          <div className={`w-full ${showCta ? 'md:w-7/12' : ''} mb-3 md:mb-0 space-y-1`}>
            <p className="text-xs font-semibold text-main-500 uppercase tracking-wide mb-1">
              {t('whatsNext.label', { defaultValue: 'Siguiente paso' })}
            </p>
            <p className="font-semibold text-gray-800">
              {title}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {description}
            </p>
          </div>
          {showCta && (
            <div className="w-full md:w-5/12 flex justify-center md:justify-end mt-3 md:mt-0">
              <Link
                to={finalNavigationHref!}
                style={{ display: 'inline-block', textDecoration: 'none' }}
              >
                <Buttons.DefaultButton
                  className="!bg-[#36DCDC] !px-5 !py-3 !w-full md:!w-auto"
                >
                  <span className="paragraph-base">{finalCtaText}</span>
                </Buttons.DefaultButton>
              </Link>
            </div>
          )}
        </div>
      </Box>
    </div>
  )
}

export default WhatsNext