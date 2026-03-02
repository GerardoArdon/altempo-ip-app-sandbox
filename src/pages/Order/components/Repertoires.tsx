import { Box } from '@/components'
import MP4 from '@assets/icons/mp4.svg?react'
import File from '@assets/icons/file.svg?react'

interface PropsRepertoires {
  name: string
  type: 'pdf' | 'mp4'
  date: string
  size: string
}

const Repertoires = ({ name, type, date, size }: PropsRepertoires) => {
  return (
    <Box style="mb-2">
      <div className="flex items-center w-full">
        <div className="w-[32px] h-[32px] bg-gray-200 mr-2 flex items-center justify-center rounded">
          {type === 'mp4' && <MP4 className="!text-[80px]" />}
          {type === 'pdf' && <File className="icon" />}
        </div>
        <div className="w-[calc(100%-40px)]">
          <p className="text-sm truncate">{name}</p>
          <p className="text-xs text-gray-400">
            {date} • {size}
          </p>
        </div>
      </div>
    </Box>
  )
}
export default Repertoires
