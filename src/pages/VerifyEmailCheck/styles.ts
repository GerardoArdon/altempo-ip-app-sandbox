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

    '.icon-container',
    'flex',
    'items-center',
    'justify-center',

    '.altempo-icon',
    'w-full',
    'h-32',

    '.content',
    'flex',
    'flex-col',
    'items-center',
    'justify-center',
    'gap-4',
    'max-w-xl',

    '.message-container',
    'flex',
    'flex-col',
    'gap-4',

    '.message-description',
    'text-gray-500',
    'dark:text-gray-400',

    '.message-description.success',
    'text-green-500',

    '.message-description.error',
    'text-red-500',

    '.spinner-container',
    'h-10',

    '.go-to-signin-button',
    'w-full',
    'mt-4',
    'self-center'
  ],
  {
    variants: {},
    defaultVariants: {}
  }
)

export default styles
