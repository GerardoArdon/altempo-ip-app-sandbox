export enum UserActions {
  read = 'read',
  create = 'create',
  update = 'update',
  delete = 'delete',
  download = 'download',
  upload = 'upload',
  send = 'send'
}

// FORMAT TO FOLLOW -> ACTION:VIEW:SPECIFIC
export enum PermissionLevels {
  ACTION = 0,
  VIEW = 1,
  SPECIFIC = 2
}
