import { css } from '@linaria/core'

const styles = css`
  .left-column {
    & .left-child-container {
      @apply min-h-[70dvh];

      @screen md {
        @apply min-h-[100dvh];
      }

      & > header,
      & > footer {
        @apply flex;

        & > div {
          @apply flex w-full justify-center;
        }
      }

      & > main {
        @apply flex flex-col justify-center w-full h-full;

        & .process-container {
          @apply flex flex-col justify-center;

          & .user-type-client {
            @apply flex flex-col items-center justify-center w-full gap-8;

            & .process-header {
              @apply flex flex-col items-start w-full gap-2;

              & h2 {
                @apply heading-2 text-accent-950 leading-none;
              }

              & p {
                @apply paragraph-xl text-[#18243E] font-medium mt-2;
              }
            }

            & .form-container {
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
            }

            & .options-checkboxs {
              @apply flex flex-col w-full gap-4;
            }

            & .type-client-selected {
              @apply pt-2 pb-2 pl-6 pr-[8em] mb-2 bg-[#EEE5FF] rounded-3xl border border-[#7505E0];

              & p {
                @apply paragraph-base text-[#7505E0] font-semibold mt-0;
              }
            }

            & .process-steps {
              @apply grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 align-baseline;

              @screen md {
                @apply flex-row;
              }

              & .card-button {
                @screen sm {
                  @apply max-w-72;
                }
              }
            }

            & .btns-actions {
              @apply flex items-end justify-end gap-2 mt-2 h-full w-full;

              & > button {
                @apply px-4 py-3 w-fit;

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
        & .account-validation-message {
          @apply flex flex-col items-center justify-center gap-4 p-4 w-full h-full;

          & .message-container {
            @apply flex flex-col items-center justify-center text-center gap-2;

            & .heading-3 {
              @apply font-black text-accent-950;
            }

            & .heading-6,
            & .paragraph {
              @apply text-[#888FA8];
            }
          }
          & .btn-login {
            @apply bg-main-500 text-[white] !px-5 !py-3;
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
