import { css } from '@linaria/core'

const styles = css`
  & .left-column {
    @apply basis-2/5;

    & .signin-layout {
      @apply min-h-[70dvh];

      @screen md {
        @apply min-h-[100dvh];
      }

      & > header,
      & > footer {
        @apply flex;

        & > div {
          @apply flex w-full;
        }
      }

      & > main {
        & .sigin-form {
          @apply flex flex-col justify-center gap-8 h-full;

          & .actions-result {
            @apply flex flex-col items-center text-center gap-4;

            & h2 {
              @apply heading-4 text-accent-950 leading-none;
            }

            & p {
              @apply paragraph-base text-[#888FA8];
            }

            & .actions-container {
              @apply flex justify-center gap-4;
            }
          }
        }
      }
    }
  }

  & .right-column {
    @apply basis-3/5 flex items-center justify-center;

    & .carousel-container {
      @apply flex w-full h-[60dvh];

      @screen md {
        @apply h-full p-8;

        & .carousel {
          @apply rounded-xl;
        }
      }

      & .carousel {
        @apply rounded-b-xl;
      }
    }
  }
`

export default styles
