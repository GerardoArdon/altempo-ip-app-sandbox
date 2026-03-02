import React, { useState } from 'react'

interface TabItem {
  label: string
  content: React.ReactNode
}

interface TabsProps {
  tabs: TabItem[]
}

const Tabs: React.FC<TabsProps> = ({ tabs }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabClick = (index: number) => {
    setActiveTab(index)
  }

  return (
    <div className="bg-white">
      <div className="relative flex justify-stretch w-full bg-gray-100 p-0.5 rounded-2xl mb-2">
        {/* Indicador deslizante */}
        <div
          className="absolute bg-main-500 rounded-2xl top-0.5 bottom-0.5 transition-all duration-300 ease-out"
          style={{
            left: `calc(${(activeTab / tabs.length) * 100}% + 2px)`,
            width: `calc(${(1 / tabs.length) * 100}% - 4px)`,
          }}
        />

        {/* Botones de tabs */}
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`px-2 py-1 text-sm font-medium flex-1 rounded-2xl transition-colors duration-200 focus:outline-none relative z-10 ${
              activeTab === index
                ? 'text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => handleTabClick(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenido de la pestaña activa */}
      <div className="overflow-y-auto max-h-[64vh] px-1 pb-4">
        {tabs[activeTab].content}
      </div>
    </div>
  )
}

export default Tabs
