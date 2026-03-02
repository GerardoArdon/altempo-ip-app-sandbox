import { useTranslation } from "react-i18next";

interface StateType {
  type: 1 | 2 | 3;
  subStepIndex?: number;
}

export interface PropsStage {
  id: number
  title: string
  type: StateType
  steps?: number
  status: string
  stepKey: string
}

const EventPoint = (event: PropsStage) => {
  const { t } = useTranslation("common")
  const renderType = () => {
    switch (event.type.type) {
      case 1:
        return (
          <div className="flex-1 mb-auto">
            <div className="relative flex items-center w-full h-4" >
              <div className="absolute left-0 border-dashed border-b border-green-500 w-full" />
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-[#0EBC93] rounded-full"></div>
            </div>
            <p className="text-p_xs mt-auto text-center" >{event.title}</p>
          </div>
        )
      case 2:
        return (
          <div className="flex-1 mb-auto">
            <div className="relative flex items-center w-full h-4" >
              <div className="absolute left-0 border-dashed border-b border-main-300 w-full" />
              <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-main-500/20 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-main-500 rounded-full"></div>
              </div>
            </div>
            <p className="text-p_xs mt-auto text-center" >{event.title}</p>
            <p className="text-xs font-normal text-gray-400 text-center">
              {`${t('ordenes.completed')} ${event.type.subStepIndex}/${event.steps}`}
            </p>
          </div>
        )
      case 3:
        return (
          <div className="flex-1 mb-auto">
            <div className="relative flex items-center w-full h-4" >
              <div className="absolute left-0 border-dashed border-b border-gray-300 w-full" />
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-400 rounded-full"></div>
            </div>
            <p className="text-p_xs mt-auto text-center" >{event.title}</p>
          </div>
        )
      default:
        return <></>
    }
  }

  return <div className="flex gap-4 flex-1">{renderType()}</div>
}

export default EventPoint
