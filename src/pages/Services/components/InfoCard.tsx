import React from 'react'

export interface InfoCardProps {
  title: string
  value: number | string
}

const InfoCard: React.FC<InfoCardProps> = ({ title, value }) => {
  return (
    <div className="rounded-lg border border-gray-200 p-4 shadow-sm bg-white">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  )
}

export default InfoCard
