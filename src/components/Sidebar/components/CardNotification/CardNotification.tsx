import { Buttons } from '@/components'
import { getFirstLetter } from '@/utils/textUtils'

interface PropsCardNotification {
  title: string
  description: string
  isNew: boolean
  name?: string
}

const CardNotification = ({
  title,
  description,
  isNew,
  name
}: PropsCardNotification) => {
  const hasName = name ?? false

  return (
    <div className="border-b-[1px] border-gray-200 mb-2">
      <div
        className={`rounded-2xl p-3 relative mt-3 mb-2 ${
          !hasName && 'bg-gray-100'
        }`}
      >
        {isNew && (
          <div className="absolute h-3 w-3 bg-red-500 rounded-full top-0 right-0" />
        )}

        <div className="flex gap-5">
          <div className="w-20">
            {hasName ? (
              <div className="w-20">
                <div className="flex w-16 h-16 bg-main-100 rounded-2xl justify-center items-center">
                  <p className="uppercase text-main-500 font-medium text-xl">
                    {getFirstLetter(hasName)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative w-16 h-16 bg-main-100 rounded-full flex justify-center items-center">
                <div className="absolute h-6 w-6 bg-main-500 rounded-full"></div>
              </div>
            )}
          </div>
          <div className="w-full">
            <p className="font-semibold">{title}</p>
            <p className="text-sm font-light text-gray-400">{description}</p>
            <div className="flex gap-3">
              {hasName && (
                <Buttons.DefaultButton
                  className="mt-2 !border-[1px] !border-gray-400 !px-5 !py-2"
                  type="button"
                  onClick={() => null}
                >
                  <span className="text-gray-600 font-semibold">Declinar</span>
                </Buttons.DefaultButton>
              )}
              <Buttons.DefaultButton
                className="submit-button mt-2 !bg-secondary-400 !px-5 !py-2"
                type="button"
                onClick={() => null}
              >
                <span className="text-gray-600 font-semibold">Revisar</span>
              </Buttons.DefaultButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardNotification
