import { css } from '@linaria/core'

const styles = css`
  @apply flex items-center justify-center min-h-screen;

  & .spinner {
    @apply animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-main-500;
  }
`

export default styles
