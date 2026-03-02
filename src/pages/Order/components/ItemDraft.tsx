import { Box, OptimizedImage } from '@/components'
import Sound from '@assets/images/sound.jpg'

const ItemDraft = () => {
  return (
    <Box style="mb-2">
      <div className="flex gap-4">
        <OptimizedImage
          className="card-image w-[70px] h-[70px] rounded-xl object-cover"
          src={Sound}
          alt="sign-up"
          loading="lazy"
          blur
        />
        <div className="w-[calc(100%-80px)] ">
          <div className="flex gap-4 justify-between">
            <p className="font-medium text-sm">Luces medianas</p>
            <p className="font-medium text-sm">x8(unidades)</p>
          </div>
          <p className="font-normal text-xs text-gray-400">Placeholder</p>
        </div>
      </div>
    </Box>
  )
}

export default ItemDraft
