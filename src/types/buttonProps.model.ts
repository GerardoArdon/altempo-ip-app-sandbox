export interface ButtonProps
  extends Omit<React.HTMLProps<HTMLButtonElement>, 'type'> {
  type?: 'submit' | 'reset' | 'button'
  isLoading?: boolean
}
