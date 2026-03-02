import { Suspense } from 'react'
import cn from 'classnames'
import { FullLoading } from '@/components'
import { LayoutDefaultProps } from '@/types'

import styles from './styles'

const Empty: React.FC<LayoutDefaultProps> = ({
  Component,
  routeConfig,
  className
}) => {
  return (
    <div className={cn('empty-layout', styles, className)}>
      <Suspense fallback={<FullLoading />}>
        <Component {...routeConfig} />
      </Suspense>
    </div>
  )
}

export default Empty
