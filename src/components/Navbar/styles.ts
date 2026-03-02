import { css } from '@linaria/core'

const styles = css`
  & > div,
  & > div > div {
    @apply flex items-center justify-center;

    &:first-child {
      @apply justify-start;
    }

    &:last-child {
      @apply justify-end;
    }

    & .altempo-icon {
      @apply h-[1.75rem] w-[7rem];
    }
  }

  & button {
    @apply flex items-center justify-center text-accent-950 text-sm gap-2 p-2;

    & .icon {
      @apply h-6 w-6;
    }
  }
`

export default styles
