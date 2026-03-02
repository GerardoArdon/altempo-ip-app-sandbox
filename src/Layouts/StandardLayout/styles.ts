import { css } from '@linaria/core'

const styles = css`
  @apply grid grid-rows-[auto_1fr_auto] p-4 gap-4;

  @screen md {
    @apply py-8 pl-8 pr-4 min-h-[100dvh];
  }

  &.with-image-background {
    background-image: url('../../assets/decorations/concentric-circles.svg');
    background-repeat: no-repeat;
    background-position: center 20vh;
    background-size: 100vw 100vh;
  }

  & > header,
  & > footer {
  }
`

export default styles
