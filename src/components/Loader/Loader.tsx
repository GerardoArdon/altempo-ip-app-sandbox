interface LoadProps {
  title?: string
  description?: string
  loading: boolean
  className?: string
}

const Loader = ({ description, loading, title, className }: LoadProps) => {
  if (!loading) return null

  return (
    <div className={`load ${className}`}>
      <div className="load__content p-5">
        {title && <p className="font-bold text-lg text-center">{title}</p>}
        <div className="loading-container">
          <div className="loading"></div>
        </div>
        {description && <p className="font-light text-center">{description}</p>}
      </div>
    </div>
  )
}

export default Loader
