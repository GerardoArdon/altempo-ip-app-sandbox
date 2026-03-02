interface PropsBox {
  children: React.ReactNode
  style?: string
}

const Box = ({ children, style }: PropsBox) => {
  return (
    <div
      className={`bg-white border-gray-200 border-[1px] rounded-xl p-4 w-full ${style}`}
    >
      {children}
    </div>
  )
}

export default Box
