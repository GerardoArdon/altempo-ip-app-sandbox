import { css } from '@linaria/core'

const styles = css`
  @apply relative overflow-hidden;

  & > span {
    @apply w-full h-full;
  }

  & .blur-image {
    @apply absolute inset-0 bg-cover bg-center bg-gray-100;
  }

  & .image {
    @apply transition-opacity duration-300 opacity-100;

    &.is-loading {
      @apply opacity-0;
    }

    &.is-error {
      @apply hidden;
    }
  }

  & .error-message {
    @apply absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500;
  }
`

export default styles
