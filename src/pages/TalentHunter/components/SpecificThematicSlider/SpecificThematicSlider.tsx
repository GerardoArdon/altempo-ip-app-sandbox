interface PropsSolistaSlider {
  data: {
    id: number
    tag: string
    typeMusic: string
    name: string
    image: string
  }[]
  showModalPurchaseOrder: (id: number) => void
}

const SpecificThematicSlider = ({
  data,
  showModalPurchaseOrder
}: PropsSolistaSlider) => {
  return (
    <div
      className="flex flex-nowrap overflow-x-scroll scrollbar-purple pb-5 gap-5 hover:cursor-pointer"
    >
      {data.map((item) => (
        <div
          className="shrink-0 w-1/2 md:w-1/3 lg:w-[32%] h-[260px] overflow-hidden rounded-2xl relative fill-white drop-shadow-xl"
          key={item.id}
          onClick={() => showModalPurchaseOrder(item.id)}
        >
          <img src={item.image} className="object-cover w-full h-full" />
          <div className="absolute left-0 top-0 pt-2 pb-5 px-2 w-full h-full inset-0 bg-gradient-to-t from-[#000000bd] via-transparent to-[#000000bd]">
            <div className="flex h-full flex-col justify-between">
              {item.tag
                ? (
                  <div className="w-fit h-fit rounded-lg text-xs bg-[#ffffffad] px-2 py-1 ">
                    <p className="text-main-500 font-semibold">{item.tag}</p>
                  </div>
                ) : (
                  <div />
                )
              }
              <div>
                <p className="text-white text-center font-semibold text-md">
                  {item.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SpecificThematicSlider
