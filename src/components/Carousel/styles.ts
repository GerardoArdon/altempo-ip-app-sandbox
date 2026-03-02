import { css } from '@linaria/core'

const styles = css`
  @apply relative w-full overflow-hidden bg-black;

  & .slides {
    @apply relative h-full;

    & .slide-item {
      @apply absolute w-full h-full transition-opacity duration-500 opacity-0;

      &.active {
        @apply opacity-100;
      }

      & .slide-image {
        @apply object-cover w-full h-full;
      }

      & .slide-description-container {
        @apply absolute inset-0 bg-black bg-opacity-40 p-8 pb-16;

        & .slide-description {
          @apply relative flex flex-col items-start justify-end h-full text-white z-10;

          & > h2,
          & > p {
            @apply leading-none;
          }
        }
      }
    }
  }

  & .indicators {
    @apply absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2;

    & button {
      @apply w-12 h-1 rounded-full transition-all bg-white bg-opacity-50;

      &:hover,
      &.active {
        @apply bg-opacity-100;
      }
    }
  }

  .bottom-gradient {
    @apply absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#18243E] to-[rgba(24,36,62,0)];
  }
`

export default styles
