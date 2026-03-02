import React, { useRef, useState, useEffect, useMemo } from 'react'
import { TabKey } from "../EditProfile"

export interface ProfileTabsProps {
  active: TabKey
  onChange: (tab: TabKey) => void
  isTalentHunter?: boolean
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({ active, onChange, isTalentHunter }) => {
  const tabs = useMemo(() => isTalentHunter
    ? ['company', 'account']
    : ['project', 'account'], [isTalentHunter])

  const tabLabels = {
    project: 'Perfil Banda',
    account: 'Datos cuenta',
    company: 'Perfil empresarial',
  }

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const activeIndex = tabs.indexOf(active as TabKey)
    const activeButton = buttonRefs.current[activeIndex]

    if (activeButton) {
      const { offsetLeft, offsetWidth } = activeButton
      setIndicatorStyle({
        left: offsetLeft - 2,
        width: offsetWidth + 4
      })
    }
  }, [active, tabs])

  return (
    <div className="bg-white my-6 w-auto">
      <div className="relative inline-flex gap-1 bg-gray-100 p-0.5 rounded-full mb-2">
        {/* Indicador deslizante */}
        <div
          className="absolute bg-main-500 rounded-full top-0.5 bottom-0.5 transition-all duration-300 ease-out"
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
          }}
        />

        {/* Botones de tabs */}
        {tabs.map((tab, index) => (
          <button
            ref={(el) => {
              buttonRefs.current[index] = el
            }}
            key={tab}
            className={`select-none px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none relative z-10 whitespace-nowrap ${active === tab
              ? 'text-white'
              : 'text-gray-500 hover:text-gray-700'
              }`}
            onClick={() => onChange(tab as TabKey)}
          >
            {tabLabels[tab as TabKey]}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ProfileTabs
