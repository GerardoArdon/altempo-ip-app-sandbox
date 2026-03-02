import React from 'react'
import { InfoCardProps } from './InfoCard'
import InfoCard from './InfoCard'

interface SectionInfoProps {
  data: InfoCardProps[]
}

const SectionInfo: React.FC<SectionInfoProps> = ({ data }) => {
  return (
    <div className="w-full grid grid-cols-3 gap-4">
      {data.map(({ title, value }) => {
        return <InfoCard title={title} value={value} />
      })}
    </div>
  )
}

export default SectionInfo
