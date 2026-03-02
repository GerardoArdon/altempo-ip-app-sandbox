import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col items-center bg-white w-full lg:rounded-xl;

  background-image: url('../../assets/decorations/welcome-bg-gradient.svg');
  background-repeat: no-repeat;
  background-position: top right;

  & .container-profile {
    @apply w-full md:w-[94%] py-8 min-h-[95vh];
  }
`

export default styles
