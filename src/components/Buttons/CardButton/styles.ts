import { css } from '@linaria/core'

const styles = css`
  @apply relative overflow-hidden rounded-xl aspect-[4/5] w-full max-w-sm
        transition-transform duration-300
        hover:scale-105 focus:scale-105;

  &.is-selected {
    @apply scale-[0.99];
  }

  &:hover,
  &:focus {
    @apply scale-y-105 scale-x-100 shadow-[0_0_20px_rgba(54,220,220,0.5)];

    .gradient-overlay {
      @apply h-2/3;
    }
  }

  & .card-image {
    @apply absolute inset-0 w-full h-full object-cover brightness-75 group-hover:brightness-90 transition-all duration-300;
  }

  & .gradient-overlay {
    @apply absolute bottom-0 left-0 right-0 bg-gradient-to-t from-accent-950/80 via-accent-950/40 to-transparent
            transition-all duration-300 h-1/3;
  }

  & .title-container {
    @apply absolute bottom-0 left-0 p-6 w-full text-left;

    & h2 {
      @apply text-white text-4xl font-bold leading-none;
    }
  }

  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 10;
  }
`

export default styles
