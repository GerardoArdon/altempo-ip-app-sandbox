import { Inputs, OptimizedImage } from '@/components'

interface PropsSystemSound {
  image: string
  system: string
}

const SystemSound = ({ image, system }: PropsSystemSound) => {
  return (
    <div className="w-full border-gray-200 border-b-[1px]">
      <div className="sm:flex items-center">
        <div className="w-full sm:w-2/12 mt-5 sm:mt-0">
          {image && (
            <OptimizedImage
              alt="sign-up"
              className="rounded-lg"
              src={image}
              loading="lazy"
              blur
            />
          )}
        </div>
        <div className="sm:w-10/12 flex flex-col gap-2 sm:p-5 ">
          <div className="flex items-center">
            <div>
              <p className="text-xl font-medium mt-3">{system}</p>
              <p className="mt-5 font-medium">
                *Todo equipo de sonido estara sujeto a la inspeccion de
                normativa de ruido
              </p>
            </div>
            <div className="pl-5">
              <Inputs.Text
                label="Cantidad"
                name="otherEvent"
                value=""
                onChange={() => null}
                type="number"
                className="!w-[100px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemSound
