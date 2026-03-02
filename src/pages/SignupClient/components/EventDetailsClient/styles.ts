import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col items-center bg-red-100 justify-center bg-white w-full lg:rounded-xl p-5 md:p-4 lg:p-8 gap-4;

  background-image: url('../../../../assets/decorations/welcome-bg-gradient.svg');
  background-repeat: no-repeat;
  background-position: top right;

  @apply min-h-[70dvh];

  @screen md {
    @apply min-h-[100dvh];
  }

  & > header,
  & > footer {
    @apply flex w-full;

    & > div {
      @apply flex w-full justify-center;
    }
  }

  & > main {
    @apply flex flex-col justify-center w-full h-full;

    & .process-container {
      @apply flex flex-col justify-center;

      & .user-type-client {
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

        & .configs-container {
          @apply w-full;

          & h2 {
            @apply heading-4 text-main-500;
          }

          & h4 {
            @apply text-[#18243E] text-p_lg uppercase font-medium tracking-wide;
          }

          & p {
            @apply paragraph-base text-[#888FA8];
          }
        }

        & .type-client-selected {
          @apply pt-2 pb-2 pl-6 pr-[8em] mb-2 bg-[#EEE5FF] rounded-3xl border border-[#7505E0];

          & p {
            @apply paragraph-base text-[#7505E0] font-semibold mt-0;
          }
        }

        & .process-steps {
          @apply grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 align-baseline;

          @screen md {
            @apply flex-row;
          }

          & .card-button {
            @screen sm {
              @apply max-w-72;
            }
          }
        }

        & .btns-actions {
          @apply flex items-end justify-end gap-2 mt-2 h-full w-full;

          & > button {
            @apply px-4 py-3 w-32;

            &:first-child {
              @apply bg-white border-[#B4BAC5];
            }

            &:last-child {
              @apply bg-[#36DCDC] border-[#36DCDC];
            }

            & > span {
              @apply font-medium text-accent-950;
            }
          }
        }
      }
    }
  }
`

export default styles
