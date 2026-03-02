import { cva } from 'class-variance-authority'

const styles = cva(
  [
    'w-full',
    'h-screen',
    'flex',
    'flex-col',
    'items-center',
    'justify-center',
    'p-4',
    'gap-8',
    'text-center',
    'bg-white',
    'dark:bg-gray-900',

    '.header',
    'flex',
    'flex-col',
    'gap-2',
    'items-center',

    '.cards-container',
    'flex',
    'flex-col',
    'md:flex-row',
    'gap-8',

    '.card',
    'relative',
    'w-64',
    'h-80',
    'rounded-lg',
    'overflow-hidden',
    'cursor-pointer',
    'transform',
    'transition-transform',
    'hover:scale-105',

    '.card-image',
    'w-full',
    'h-full',
    'object-cover',

    '.card-overlay',
    'absolute',
    'inset-0',
    'bg-black',
    'bg-opacity-50',
    'flex',
    'items-center',
    'justify-center',

    '.card-text',
    'text-white',
    'text-2xl',
    'font-bold',
    'text-center',

    '.invitations-container',
    'flex',
    'items-center',
    'justify-center',
    'mt-8',
  ],
  {
    variants: {},
    defaultVariants: {}
  }
)

export default styles
