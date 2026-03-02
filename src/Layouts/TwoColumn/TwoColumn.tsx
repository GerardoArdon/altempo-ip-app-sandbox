import cn from 'classnames'

import styles from './styles'

type Props = {
  leftChild: React.ReactNode
  rightChild: React.ReactNode
  className?: string
}

const TwoColumn: React.FC<Props> = ({ leftChild, rightChild, className }) => {
  return (
    <div className={cn('two-column-layout', styles, className)}>
      <div className="left-column">{leftChild}</div>
      <div className="right-column">{rightChild}</div>
    </div>
  )
}

export default TwoColumn
