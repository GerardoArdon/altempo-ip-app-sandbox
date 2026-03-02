import React from 'react'

interface TitleHeaderProps {
  title: string
  description: string
}

export const TitleHeader: React.FC<TitleHeaderProps> = ({
  title,
  description
}) => {
  return (
    <div className="mb-5 pb-3 border-b border-gray-200 w-full">
      <div className="md:flex md:items-center md:gap-4 mb-5 md:mb-0">
        <h1 className="font-bold text-4xl my-5 flex flex-col md:flex-row md:items-center">
          {title}
        </h1>
      </div>
      <p>
        {description}
      </p>
    </div>
  )
}

export default TitleHeader