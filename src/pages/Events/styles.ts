import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col items-center bg-white w-full lg:rounded-xl;
  background-image: url('../../assets/decorations/welcome-bg-gradient.svg');
  background-repeat: no-repeat;
  background-position: top right;

  & .container-profile {
    @apply w-full md:w-[94%] py-8;

    & .table-custom {

      & .overflow-y-auto {
          & table{
            & thead {

              & tr td {
                @apply !bg-gray-100;
              }

              & tr td:first-child {
                @apply !bg-gray-100 rounded-s-lg;
              }
              & tr td:last-child {
                @apply !bg-gray-100 rounded-e-lg;
              }

            }
          }
          & tbody {
            @apply text-sm;

            & tr {
              @apply border-b-[1px] border-gray-200;

              & td:first-child p {
                @apply text-[#0528E0];
              }
            }
          }
      }
  }
`

export default styles
