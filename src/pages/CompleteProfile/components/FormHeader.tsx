interface PropsFormHeader {
  title: string
  description: string
}

const FormHeader = ({ title, description }: PropsFormHeader) => {
  return (
    <div className="form-header">
      <h4 className="paragraph-base">{title}</h4>
      <span className="paragraph-sm">{description}</span>
    </div>
  )
}

export default FormHeader
