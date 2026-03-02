import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col items-center justify-center bg-white w-full lg:rounded-xl p-5 md:p-4 lg:p-9 gap-4;

  background-image: url('../../assets/decorations/welcome-bg-gradient.svg');
  background-repeat: no-repeat;
  background-position: top right;

  & .submit-button {
    @apply bg-[#36DCDC] text-[#023939] font-medium text-base rounded-full py-3 px-4;
  }

  & .submit-button-b {
    @apply bg-[#36DCDC] text-[#023939] font-medium text-white rounded-full py-3 px-4;
  }

  & .img-container {
    img {
     @apply relative w-full rounded-xl p-1;
    }
  }
}
`

export default styles
