export interface Album {
  id: number
  title: string
  cover_image: string | null
  url_link: string
  music_project: number
  type: 'ALBUM' | 'EP'
}

export interface Single {
  id: number
  title: string
  url_link: string
  music_project: number
  album?: {
    id: number
    title?: string
  }
}

export interface Video {
  id: number
  video_url: string
  caption: string
  music_project: number
  created_at: string
  updated_at: string
}
