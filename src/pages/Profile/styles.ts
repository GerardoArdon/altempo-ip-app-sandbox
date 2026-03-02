import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col items-center bg-white w-full lg:rounded-xl;

  & .container-profile {
    @apply w-full md:w-[94%];

    & .image-profile {
      @apply w-20 h-20 rounded-full bg-center bg-cover bg-no-repeat block mx-0 absolute -bottom-10 border-4 border-white;

      & .checkmark {
        @apply absolute -bottom-1 right-0;
      }
    }
    & .description-profile {
      @apply pt-14 text-center px-5 pb-5 mb-5 border-b-[1px] border-gray-200;

      & .separator {
        @apply pl-2 my-2 pr-5 text-center md:text-left relative;
      }

      & .separator::before {
        content: '';
        @apply absolute top-1 right-0 w-[2px] h-[40px] bg-[#D7DAE0];
      }

      & .cancel-button {
        @apply !border-[#B4BAC5];

        & span {
          @apply text-[#18243E] px-4 font-medium;
        }
      }
    }
  }
`

export default styles
