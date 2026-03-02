import { css } from '@linaria/core'

const styles = css`
  & .form-container {
    & .form-group {
      & .remember-me-button {
        & > span {
          @apply paragraph-base font-normal text-[#000000];
        }

        /* TODO: Comment this on meet */
        /* & .custom-radio {
          @apply rounded;
        } */
      }

      & .forgot-password {
        @apply flex flex-wrap items-center justify-end text-sm w-full gap-x-2;

        & span {
          @apply paragraph-base font-normal text-[#000000] text-right;
        }

        & .text-button {
          @apply p-0;

          &:hover {
            transform: scale(1.008);
          }

          & > span {
            @apply font-medium text-[#7505E0];
          }
        }
      }
    }

    & .actions {
      & .submit-button {
        @apply w-full;
      }
    }
  }

  & .create-account-container {
    @apply flex flex-col items-center justify-center;

    & .text-button {
      @apply p-0;

      &:hover {
        transform: scale(1.008);
      }

      & > span {
        @apply font-medium text-[#7505E0];
      }
    }
  }
`

export default styles
