import { css } from '@linaria/core'

export const burguerButtonStyles = css`
  @apply lg:hidden fixed top-4 left-6 z-50 p-2 rounded-lg bg-white shadow-lg;
`

export const overlayStyles = css`
  @apply lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30;
`

export const sidebarStyles = css`
  @apply fixed h-screen w-[343px] inset-y-0 left-0 flex flex-col h-full w-80
         transform transition-transform duration-300 ease-in-out
         z-40 -translate-x-full bg-[#F6F7F9] gap-4 overflow-y-auto;

  @screen lg {
    @apply static translate-x-0 w-96;
  }

  &.is-open {
    @apply translate-x-0;
  }

  & .top-bar {
    @apply flex border-b border-b-[#EDEEF1] px-6 py-4;

    & .logo {
      @apply grow flex items-center pl-14 transition-all duration-300 ease-in-out;

      @screen lg {
        @apply pl-0;
      }

      & > svg > path {
        @apply fill-[#7505E0];
      }
    }

    & .actions {
      @apply grow-0;

      & .notification-button {
        @apply relative w-10 h-10 bg-[#ECEDF2] rounded-full;

        & .dot-indicator {
          @apply w-2.5 h-2.5 bg-[#FF360A] rounded-full absolute top-0 right-0;
        }
      }
    }
  }

  & .menu-section {
    @apply flex flex-col px-6 lg:pl-0;

    &.main-menu {
      @apply flex-1;
    }

    &:last-child {
      @apply pb-4 lg:pb-0;
    }

    & .section-name {
      @apply paragraph-xs text-[#888FA8] font-medium mb-2;
    }

    & .menu-item {
      @apply flex items-center px-4 py-2 rounded-lg gap-4 h-[48px] w-[295px];

      &:hover {
        @apply bg-white;
      }

      &.active {
        @apply bg-white;

        & .icon {
          & > path {
            @apply stroke-[#7505E0];
          }
        }
      }

      &.profile-menu {
        & .avatar {
          @apply min-w-10 min-h-10 max-w-10 max-h-10 bg-[#7505E0] rounded-lg flex items-center justify-center text-white;
        }

        & .username {
          @apply flex flex-col flex-1;

          & .name {
            @apply text-sm font-medium text-[#18243E];
          }

          & .email {
            @apply text-xs text-[#888FA8];
          }
        }
      }

      & .icon {
        @apply w-5;
      }

      & > span {
        @apply paragraph-base text-[#888FA8] font-medium;
      }
    }
  }
`
