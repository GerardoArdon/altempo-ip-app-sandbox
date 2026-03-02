import cn from 'classnames'
import { InputProps } from '@/types'
import styles from '../styles'

import SearchIcon from '@assets/icons/search.svg?react'

interface Props extends InputProps {
  label?: string
}

const Search: React.FC<Props> = ({ className, type, ...rest }) => (
  <div className={cn(styles, 'search', className)}>
    <div className="input-wrapper">
      <div className="prefix-icon">
        <SearchIcon />
      </div>
      <input {...rest} type={type} />
    </div>
  </div>
)

export default Search
