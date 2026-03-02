import { css } from '@linaria/core'

const commonStyles = css`
  @apply flex flex-col gap-8;

  & .form-header {
    @apply flex flex-col gap-2;

    & .title {
      @apply leading-none;
    }

    & .description {
      @apply text-[#4E535C];
    }
  }

  & .form-container {
    @apply flex flex-col gap-4;

    & .form-group {
      @apply flex gap-2;

      & > div {
        & .input-wrapper {
          @apply bg-white;
        }
      }
    }

    & .actions {
      @apply flex items-center justify-center mt-4;
    }
  }
`

export default commonStyles
