import { css } from '@linaria/core'

const styles = css`
  @apply min-h-screen flex items-center justify-center;

  & > div {
    @apply flex flex-col items-center text-center;

    h1 {
      @apply text-6xl font-bold text-gray-800;
      @media (max-width: 768px) {
        @apply text-4xl;
      }
    }

    p {
      @apply text-xl text-gray-600 mt-4;

      &.subtitle {
        @apply text-gray-500 mt-2;
        @media (max-width: 768px) {
          @apply text-base;
        }
      }
    }
  }
`

export default styles
