import WelcomeStatsCard from './WelcomeStatsCard'
import MusicNoteIcon from '@assets/icons/music-note.svg?react'
import MicIcon from '@assets/icons/mic.svg?react'
import VynilIcon from '@assets/icons/vynil.svg?react'
import useDashboardMetrics from '../hooks/useDashboardMetrics'
import { Spinner } from '@/components'
import { useTranslation } from 'react-i18next'

function timeRelative(fechaObjetivo: Date | string): string {
  const ahora = new Date()
  const fecha = new Date(fechaObjetivo)

  const diffMs = fecha.getTime() - ahora.getTime()
  const diffSec = Math.round(diffMs / 1000)

  const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })

  const divisiones: { unidad: Intl.RelativeTimeFormatUnit; segundos: number }[] = [
    { unidad: 'year', segundos: 60 * 60 * 24 * 365 },
    { unidad: 'month', segundos: 60 * 60 * 24 * 30 },
    { unidad: 'week', segundos: 60 * 60 * 24 * 7 },
    { unidad: 'day', segundos: 60 * 60 * 24 },
    { unidad: 'hour', segundos: 60 * 60 },
    { unidad: 'minute', segundos: 60 },
    { unidad: 'second', segundos: 1 }
  ]

  for (const division of divisiones) {
    const cantidad = diffSec / division.segundos
    if (Math.abs(cantidad) >= 1) {
      return rtf.format(Math.round(cantidad), division.unidad)
    }
  }

  return rtf.format(0, 'second')
}

const WelcomeStats = () => {
  const { metrics, isLoading } = useDashboardMetrics()
  const { t } = useTranslation('common')

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full py-8">
        <Spinner size="lg" />
      </div>
    )
  }

  // Format next event text
  const nextEventText = metrics?.next_event 
    ? timeRelative(metrics.next_event)
    : t('dashboard.musician.stats.noEvents')

  // Format income as currency
  const formattedIncome = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(metrics?.last_month_income || 0)

  return (
    <div className="flex flex-wrap gap-5 justify-between w-full">
      <WelcomeStatsCard
        icon={<MusicNoteIcon />}
        value={metrics?.finished_events?.toString() || '0'}
        title={t('dashboard.musician.stats.finishedEvents')}
        bgColor="bg-main-100"
        textColor="text-main-500"
      />
      <WelcomeStatsCard
        icon={<MicIcon />}
        value={nextEventText}
        title={t('dashboard.musician.stats.nextEvent')}
        bgColor="bg-secondary-100"
        textColor="text-secondary-500"
      />
      <WelcomeStatsCard
        icon={<VynilIcon />}
        value={formattedIncome}
        title={t('dashboard.musician.stats.lastMonthIncome')}
        bgColor="bg-amber-100"
        textColor="text-amber-500"
      />
      {/* <WelcomeStatsCard
        icon={<MusicNoteIcon />}
        value={metrics?.total_active_services?.toString() || '0'}
        title={t('dashboard.musician.stats.activeServices')}
        bgColor="bg-green-100"
        textColor="text-green-500"
      /> */}
    </div>
  )
}

export default WelcomeStats
