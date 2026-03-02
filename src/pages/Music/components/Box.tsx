interface PropsBox {
  title?: React.ReactNode
  value?: React.ReactNode
  children?: React.ReactNode
}

const Box = ({ children, title, value }: PropsBox) => {
  return children ? (
    <div className="bg-white border-gray-200 border-[1px] rounded-xl p-4 w-full">
      {children}
    </div>
  ) : (
    <div className="bg-white border-gray-200 border-[1px] rounded-xl p-4 w-full">
      <p className="text-[#888FA8] text-xs mb-1">{title}</p>
      <p className="text-xl font-inter">{value}</p>
    </div>
  )
}

export default Box
