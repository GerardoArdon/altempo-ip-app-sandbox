import cn from 'classnames'
import styles from './styles'

type Props = {
  navbarContent: React.ReactNode
  children: React.ReactNode
  footerContent: React.ReactNode
  className?: string
  showConcentricCirclesBackground?: boolean
}

const StandardLayout: React.FC<Props> = ({
  navbarContent,
  children,
  footerContent,
  className,
  showConcentricCirclesBackground = false
}) => (
  <div
    className={cn(
      'standard-layout',
      styles,
      { 'with-image-background': showConcentricCirclesBackground },
      className
    )}
  >
    <header>{navbarContent}</header>
    <main>{children}</main>
    <footer>{footerContent}</footer>
  </div>
)

export default StandardLayout
