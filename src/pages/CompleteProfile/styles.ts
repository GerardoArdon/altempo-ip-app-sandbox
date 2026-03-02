import { css } from '@linaria/core'

// Custom scrollbar styles
export const customScrollbar = css`
  scrollbar-width: thin;
  scrollbar-color: #E5DBFF #F6F7F9;

  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: #E5DBFF;
    border-radius: 8px;
  }
  &::-webkit-scrollbar-track {
    background: #F6F7F9;
  }
`

const styles = css`
  & .left-column {
    & .signup-form-layout {
      @apply min-h-[70dvh];

      @screen md {
        @apply min-h-[100dvh];
      }

      & > header,
      & > footer {
        @apply flex;

        & > div {
          @apply flex w-full;
        }
      }

      & > main {
        & .form-container {
          @apply flex flex-col items-start w-full h-full gap-4;

          & .stepper-container {
            @apply flex w-full;

            & .stepper {
              @apply w-full;
            }
          }

          & .account-validation-message {
            @apply flex flex-col items-center justify-center gap-4 p-4 w-full h-full;

            & .message-container {
              @apply flex flex-col items-center justify-center text-center gap-2;

              & .heading-3 {
                @apply font-black text-accent-950;
              }

              & .heading-6,
              & .paragraph-base {
                @apply text-[#888FA8];
              }
            }
          }

          & .form-header {
            @apply flex flex-col w-full mb-5 pb-5 border-b-[1px] border-b-gray-200 mt-5;

            & > h4 {
              @apply font-medium leading-normal text-accent-950 tracking-widest;
            }

            & > span {
              @apply text-[#888FA8];
            }
          }

          & .loading {
            @apply flex items-center justify-center w-full h-full;

            & > span {
              @apply text-accent-950;
            }
          }

          & > form {
            @apply flex flex-col gap-4 w-full h-full;

            & .form-row {
              @apply flex flex-col gap-4;

              @screen md {
                @apply flex-row;
              }

              & > div {
                @apply w-full;

                & .input-wrapper {
                  @apply bg-white;
                }
              }
            }

            & .actions {
              @apply flex items-end justify-end gap-2 mt-2 h-full;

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
    }
  }

  & .right-column {
    @apply flex items-center justify-center;

    @screen md {
      @apply px-0 py-8 pr-8 pl-4;
    }

    & .video-card-container {
      @apply relative flex rounded-b-xl overflow-hidden w-full h-[35dvh];

      @screen md {
        @apply w-full h-full rounded-xl;
      }

      & .card-image {
        @apply object-cover w-full h-full;
        & .image {
          @apply object-cover w-full h-full;
        }
      }

      & .card-items {
        @apply absolute flex w-full h-full p-8;

        & .items {
          @apply relative w-full h-full;

          & .selected-profile {
            @apply absolute bottom-0 right-0 z-10 flex flex-col items-end gap-2;

            & > span,
            & > h1 {
              @apply text-white;
            }

            & > span {
              @apply font-medium text-right;
            }

            & > h1 {
              @apply font-black text-right leading-none;
            }

            & > button {
              @apply flex items-center gap-2 text-white p-0;

              & > svg {
                & > path {
                  @apply stroke-secondary-400;
                }
              }

              & > span {
                @apply font-semibold text-secondary-400 underline;
              }
            }
          }
        }
      }

      & .bottom-gradient {
        @apply absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#18243E] to-[rgba(24,36,62,0)];
      }
    }
  }
`

export default styles
