import { css } from '@linaria/core'

const styles = css`
  & .modal-overlay {
    @apply fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 flex justify-center items-center z-50;
  }
  & .modal-content {
    @apply bg-white p-5 rounded-2xl max-w-lg w-full flex flex-col relative shadow-lg;
  }
  & .modal-header {
    @apply text-xl font-semibold mb-4 text-[#18243E] mt-2;
  }
  & .modal-body {
    @apply flex-grow mb-4;
  }
  & .modal-footer {
    @apply flex justify-end gap-5;
  }
  & .modal-cancel-button {
    @apply bg-[#ffffff] text-[#000000] border-[1px] border-[#dedede] py-2 px-6 rounded-full cursor-pointer transition-colors duration-300;

    &:hover {
      @apply bg-gray-100;
    }
  }
  & .modal-accept-button {
    @apply bg-[#FF360A] text-white border-none py-2 px-6 rounded-full cursor-pointer transition-colors duration-300;

    &:hover {
      @apply bg-[#d92e08];
    }
  }
`
export default styles
