import { css } from '@linaria/core'

const styles = css`
  @apply w-full;

  @screen sm {
    @apply w-[640px];
  }

  @screen md {
    @apply w-[768px];
  }

  @screen lg {
    @apply w-[1024px];
  }

  & > header,
  & > footer {
    @apply flex;

    & > div {
      @apply flex w-full;
    }
  }

  & > main {
    @apply flex flex-col justify-center w-full h-full;

    & .process-container {
      @apply flex flex-col justify-center;

      & .account-type {
        @apply flex flex-col items-center justify-center w-full gap-8;

        & .process-header {
          @apply flex flex-col items-start w-full gap-2;

          & h2 {
            @apply heading-2 text-accent-950 leading-none;
          }

          & p {
            @apply paragraph-base text-[#4E535C];
          }
        }

        & .process-steps {
          @apply flex flex-col justify-center items-center w-full gap-4;

          @screen md {
            @apply flex-row;
          }

          & .card-button {
            @screen sm {
              @apply max-w-72;
            }
          }
        }
      }
    }
  }

  & > footer {
    & > div {
      @apply justify-center;
    }
  }
`

export default styles
