import { css } from '@linaria/core'

const styles = css`
  @apply relative min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8;

  & .icon-container {
    @apply absolute top-10 p-4;

    & .altempo-icon {
      @apply h-[1.75rem] w-[7rem];
    }
  }

  & .content {
    @apply flex flex-col justify-center items-center max-w-md w-full gap-4;

    & .spinner-container {
      @apply flex justify-center items-center;
    }

    & .message-container {
      @apply text-center;

      & > h2 {
        @apply leading-none font-black text-accent-950;
      }

      & .message-description {
        @apply text-accent-950;

        &.error {
          @apply text-error-500;
        }

        &.success {
          @apply text-success-500;
        }
      }
    }

    & .go-to-signin-button {
      @apply py-2 px-4 text-center;
    }
  }
`

export default styles
