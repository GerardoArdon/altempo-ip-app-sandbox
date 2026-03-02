export interface SigninFields {
  username: string
  password: string
  rememberMe: boolean
}

export interface SigninRequiredFields {
  username?: string
  password?: string
}

export interface RequestRestorePasswordFields {
  email: string
}

export interface RequestRestorePasswordRequiredFields {
  email?: string
}

export interface RestorePasswordFields {
  password: string
  confirmPassword: string
}

export interface RestorePasswordRequiredFields {
  password?: string
  confirmPassword?: string
}
