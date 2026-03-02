import { ReactNode } from 'react'

interface PropsWelcomeStatsCard {
  icon: ReactNode
  title: string
  value: string
  bgColor: string
  textColor: string
  onClick?: () => void
}

const WelcomeStatsCard = ({
  icon,
  title,
  value,
  bgColor,
  textColor,
  onClick
}: PropsWelcomeStatsCard) => {
  return (
    <div
      className={`relative flex items-center justify-between p-4 rounded-xl ${bgColor} text-black w-full lg:w-[30%]`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex items-center gap-4">
        <div className="text-xl text-black">{icon}</div>
        <div className="flex flex-col">
          <span className="text-base text-black font-medium">{title}</span>
          <span className="text-2xl font-medium">{value}</span>
        </div>
      </div>
      
      <span
        className={`absolute top-0 right-2 text-3xl ${textColor}`}
        onClick={onClick}
        style={{ cursor: onClick ? 'pointer' : 'default' }}
      >
        &#8599;
      </span>
    </div>
  )
}

export default WelcomeStatsCard