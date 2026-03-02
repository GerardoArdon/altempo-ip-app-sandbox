interface CustomInputProps {
  helperText?: string
  optional?: boolean
  error?: string
  showRevealPasswordButton?: boolean
}

export interface InputProps
  extends React.HTMLProps<HTMLInputElement>,
    CustomInputProps {
  label?: string
}
export interface TextAreaProps
  extends React.HTMLProps<HTMLTextAreaElement>,
    CustomInputProps {
  label: string
  value: string
  characterLimit?: number
  onValueChange: (value: string) => void
}

export interface SelectOption {
  label: string
  value: string | number
  group?: string
  metadata?: {
    type?: number
    category?: number
    type_display?: string
    category_display?: string
  }
}

export interface SelectProps
  extends React.HTMLProps<HTMLSelectElement>,
    CustomInputProps {
  label: string
  options: SelectOption[]
  selectedValue?: SelectOption
  searchPlaceholder?: string
  closeOnSelect?: boolean
  onSelectChange?: (value: SelectOption) => void
}

export interface DatePickerProps extends CustomInputProps {
  label: string
  value?: Date
  onChange?: (date: Date) => void
  className?: string
  closeOnSelect?: boolean
  optional?: boolean
  lockPastDates?: boolean
  lockFutureDates?: boolean
}
