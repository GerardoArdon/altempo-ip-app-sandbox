import React from 'react'

interface StatsHeaderProps {
  servicesCount?: number
  rating?: number
  timeOnPlatform?: string
}

const StatBox: React.FC<{ title: string; value: React.ReactNode }> = ({ title, value }) => (
  <div className="border rounded-xl p-4 bg-white">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-xl font-semibold">{value}</p>
  </div>
)

const StatsHeader: React.FC<StatsHeaderProps> = ({ servicesCount = 0, rating = 0, timeOnPlatform = '—' }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
      <StatBox title="Servicios impartidos" value={servicesCount} />
      <StatBox title="Ranking global" value={rating} />
      <StatBox title="Tiempo en la plataforma" value={timeOnPlatform} />
    </div>
  )
}

export default StatsHeader
