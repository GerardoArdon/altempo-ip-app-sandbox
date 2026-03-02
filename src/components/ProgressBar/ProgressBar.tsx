interface ProgressBarProps {
  data: { name: string; color: string; value: number }[]
}

const ProgressBar: React.FC<ProgressBarProps> = ({ data }) => {
  const totalValue = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div>
      <div className="flex flex-row gap-3 mb-3">
        {data.map((item, index) => (
          <div
            key={index}
            className={`h-3 rounded-full ${item.color}`}
            style={{
              width: `${(item.value / totalValue) * 100}%`
            }}
          />
        ))}
      </div>

      <div className="flex flex-row gap-3">
        {data.map((item, index) => (
          <div key={index} className="flex gap-1 items-center">
            <span className={`h-3 w-3 rounded-full block ${item.color}`} />
            <p className="text-sm">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgressBar
