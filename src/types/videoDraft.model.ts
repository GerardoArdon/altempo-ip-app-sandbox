export type VideoDraftStatus = 'INPROCESS' | 'APPROVED' | 'REJECTED'

export interface VideoDraft {
  id: number
  video_url: string
  caption: string
  created_at: string
  updated_at: string
  status: VideoDraftStatus
  feedback: string | null
  reviewed_at: string | null
  music_project: number
  reviewed_by: number | null
}

export interface CreateVideoDraftPayload {
  video_url: string
  caption: string
}

export interface PublishedVideo {
  id: number
  video_url: string
  caption: string
  created_at: string
  music_project: number
}
