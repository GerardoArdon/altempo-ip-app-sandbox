type CardEventConceptProps = {
  imgUrl: string
  tag: string
  title: string
  description: string
  footerText: string
}

const CardEventConcept: React.FC<CardEventConceptProps> = ({
  imgUrl,
  tag,
  title,
  description,
  footerText
}) => {
  return (
    <div className="card-slider-event-concept">
      <div
        className="img-container"
        style={{ backgroundImage: `url(${imgUrl})` }}
      ></div>
      <div className="card-body">
        <div className="tag">
          <p>{tag}</p>
        </div>
        <h5 className="title">{title}</h5>
        <p className="description">{description}</p>
        <div className="card-footer">
          <p>{footerText}</p>
        </div>
      </div>
    </div>
  )
}

export default CardEventConcept
