import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col w-full h-full;

  @screen md {
    @apply flex-row;
  }

  &.with-image-background {
    background-image: url('../../assets/decorations/concentric-circles.svg');
    background-repeat: no-repeat;
    background-position: center 20vh;
    background-size: 100vw 100vh;
  }

  & .left-column {
    @apply basis-2/3 order-2;

    @screen md {
      @apply order-none;
    }
  }

  & .right-column {
    @apply basis-1/3 order-1;

    @screen md {
      @apply order-none;
    }
  }
`

export default styles
