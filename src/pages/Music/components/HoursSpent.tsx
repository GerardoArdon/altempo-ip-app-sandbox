import React from 'react'
import Box from './Box'
import ProgressBar from '@/components/ProgressBar/ProgressBar'

interface HoursSpentProps {
  totalHours: number
  date: string
}

const data = [
  { name: 'Clases', color: 'bg-main-500', value: 10 },
  { name: 'Eventos', color: 'bg-secondary-500', value: 5 },
  { name: 'Otros', color: 'bg-gray-300', value: 2 }
]

const HoursSpent: React.FC<HoursSpentProps> = ({ totalHours, date }) => {
  return (
    <Box>
      <div className="flex flex-1 flex-col h-full justify-between">
        <div>
          <p className="font-medium">Horas invertidas</p>
          <p className="text-sm text-[#888FA8]">{date}</p>
          <p className="font-bold text-h_2 mt-4 mb-10">{totalHours}h</p>
        </div>
        <ProgressBar data={data} />
      </div>
    </Box>
  )
}

export default HoursSpent
