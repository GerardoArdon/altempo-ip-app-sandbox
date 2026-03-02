import Box from '../../../components/Box/Box'
import Checkmark from '@assets/icons/arrow-service.svg?react'

interface PropsService {
  image: string
  title: string
  description: string
  level: string
}

const Services = ({ image, title, description, level }: PropsService) => {
  return (
    <Box style="md:!p-0 flex mb-2">
      <div
        className="min-h-28 min-w-40 bg-no-repeat bg-cover bg-center rounded-s-lg"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="p-4 md:px-4 md:py-4 md:flex items-center justify-between w-full">
        <div className="flex flex-wrap gap-3 pr-3 w-[90%]">
          <p className="text-black font-semibold text-lg">{title}</p>
          <span className="text-sm px-3 py-1 rounded-xl bg-secondary-200 leading-normal text-[#006565]">
            {level}
          </span>
          <p className="text-[#4E535C]">{description}</p>
        </div>
        <Checkmark style={{ width: '2rem', height: '2rem' }} />
      </div>
    </Box>
  )
}

export default Services
