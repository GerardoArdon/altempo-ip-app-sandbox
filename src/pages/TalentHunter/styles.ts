import { css } from '@linaria/core'

const styles = css`
  @apply flex flex-col items-center justify-center bg-white w-full lg:rounded-xl p-5 md:p-4 lg:p-8 gap-4;

  background-image: url('../../assets/decorations/welcome-bg-gradient.svg');
  background-repeat: no-repeat;
  background-position: top right;

  & .container-student {
    @apply w-full md:w-[94%];

    & .header-student {
      @apply mb-5 py-5 border-b-[1px] border-gray-200 w-full;

      & h1 {
        @apply font-bold mb-4;
      }
    }

    & .card-music {
      @apply rounded-2xl px-4 py-5 flex items-center gap-4;

      & .icon-card {
        @apply w-10 h-10;
      }

      & .info-card {
        @apply flex flex-col flex-wrap;

        & .title {
          @apply leading-[10px];
        }

        & button {
          @apply bg-transparent border-[1px] border-[#38B54B] pl-2 pr-4 py-0;
          & span {
            @apply text-[#009A19];
          }
        }
      }
    }

    & .card-slider-event-concept.first-card {
      @apply flex flex-col h-full;

      & .img-container {
        @apply h-40 w-full bg-[#C5FFA3] rounded-t-2xl;
      }

      & .card-body {
        @apply grow flex flex-col justify-center items-center gap-2;
        & p {
          @apply text-center text-gray-500 font-semibold;
        }
      }

      &:hover {
        @apply hover:cursor-pointer;
        & .card-body {
          & p {
            @apply scale-100;
            transform: scale(1.05);
            transition: 0.6s;
          }
        }
      }
    }

    & .card-slider-event-concept {
      @apply flex flex-col h-full rounded-2xl border-[1px] border-[#D7DAE0];

      & .img-container {
        @apply h-40 w-full bg-[gray] rounded-t-2xl bg-cover bg-no-repeat bg-center;
      }

      & .card-body {
        @apply p-4 grow flex flex-col;
        & .tag {
          @apply bg-[#B4FDFD] w-fit rounded-2xl px-2 py-1;
          & p {
            @apply text-xs text-[#006565];
          }
        }
        & h5.title {
          @apply text-lg font-medium leading-[1] my-2 text-[#000000];
        }
        & p.description {
          @apply text-[#4E535C] text-xs line-clamp-2;
        }

        & .card-footer {
          @apply text-xs mt-3 font-medium text-[#000000];
        }
      }

      &:hover {
        @apply hover:cursor-pointer;
        & .card-body {
          & h5.title {
            @apply scale-100;
            transform: scale(1.03);
            transition: 0.6s;
          }
          & p.description {
            @apply scale-100;
            transform: scale(1.03);
            transition: 0.6s;
          }
          & .card-footer {
            @apply scale-100;
            transform: scale(1.03);
            transition: 0.6s;
          }
        }
      }
    }
  }
`

export default styles
