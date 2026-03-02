import React from 'react'

type Day = {
  label: string
  date: number
  hours: string[]
}

const weeklyData: Day[] = [
  { label: 'Lun.', date: 16, hours: ['8:00 am', '9:00 am'] },
  { label: 'Mar.', date: 17, hours: ['8:00 am', '9:00 am'] },
  { label: 'Mié.', date: 18, hours: ['7:00 am', '8:00 am', '9:00 am'] },
  { label: 'Jue.', date: 19, hours: ['7:00 am', '8:00 am', '10:00 am'] },
  { label: 'Vie.', date: 20, hours: ['7:00 am', '8:00 am', '9:00 am'] },
  { label: 'Sáb.', date: 21, hours: ['7:00 am', '8:00 am', '11:00 am'] }
]

const WeeklyTimePicker: React.FC = () => {
  const maxHours = Math.max(...weeklyData.map((day) => day.hours.length))

  return (
    <div className="rounded-xl shadow p-4 bg-white w-full max-w-3xl mx-auto text-sm">
      {/* Día y fecha */}
      <div className="grid grid-cols-6 gap-2 text-center border-b pb-3 mb-3">
        {weeklyData.map((day, i) => (
          <div key={i}>
            <p className={`font-semibold ${i === 0 ? 'text-main-500' : ''}`}>
              {day.label}
            </p>
            <p
              className={`text-xs ${i === 0 ? 'text-main-500 font-bold' : ''}`}
            >
              {day.date}
            </p>
          </div>
        ))}
      </div>

      {/* Horas */}
      <div className={`grid grid-cols-6 gap-2`}>
        {weeklyData.map((day, i) => (
          <div key={i} className="flex flex-col gap-2 items-center">
            {Array.from({ length: maxHours }).map((_, hourIdx) => (
              <div
                key={hourIdx}
                className={`w-full text-center text-xs py-1 px-2 rounded-md ${
                  day.hours[hourIdx] ? 'bg-gray-100 text-gray-900' : 'invisible'
                }`}
              >
                {day.hours[hourIdx]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeeklyTimePicker
