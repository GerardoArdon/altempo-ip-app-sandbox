export enum MusicServiceCategories {
  MUSIC_LEARNING = 1,
  MUSIC_MARKETING = 2,
  MUSIC_SETTING = 3, // this is the same as ambientation
  MUSIC_THERAPY = 4,
}
export interface MusicProjectType {
  id: number
  name: string
  display_name: string
}

export interface MusicGenreTag {
  id: number
  name: string
}

export interface LanguageTag {
  id: number
  code: string
  name: string
}

export const LANGUAGES: LanguageTag[] = [
  { id: 1, code: 'en', name: 'Inglés' },
  { id: 2, code: 'es', name: 'Español' },
  { id: 3, code: 'jp', name: 'Japonés' },
];

export interface GalleryItem {
  id: number
  image: string
  caption: string | null
  uploaded_at: string
  thumbnail_position: string | null
}

export interface InstrumentRef {
  id: number
  name: string
  description: string
  type: number
  type_display: string
  category: number
  category_display: string
}

export interface ProjectInstrument {
  id: number
  instrument: InstrumentRef
  quantity: number
  music_project: number
  brand?: string
  model?: string
  price_per_instrument?: string
}

export interface InstrumentSetInstrumentDetails {
  id: number
  instrument_name: string
  price_per_instrument: string
  quantity: number
}

export interface InstrumentSet {
  id: number;
  instrument_set_name: string;
  instruments?: InstrumentSetInstrumentDetails[];
  calculated_total_price?: string; // convert to number (decimal)
}

export interface ProjectMember {
  id?: number
  name?: string
  // allow forward compatibility with backend shape
  [key: string]: any
}

export interface OrderService {
  id?: number
  title?: string
  description?: string
  level?: string
  image?: string
  // allow forward compatibility with backend shape
  [key: string]: any
}

export interface ServiceCategory {
  id: number
  name: string
  description: string
  image: string | null
  tag: number
}

export interface CountryInformation {
  id: number
  name: string
  iso_code: string
}

export interface MusicProject {
  id: number
  instruments: ProjectInstrument[]
  project_type?: MusicProjectType
  music_genre_tags: MusicGenreTag[]
  languages: LanguageTag[]
  topics: any[]
  gallery: GalleryItem[]
  name: string
  slug: string
  description: string | null
  created_at: string
  availability_for: string | null
  number_courses: number
  number_students: number
  score: number
  manager_name: string | null
  manager_number: string | null
  biography: string | null
  profile_image: string | null
  cover_image: string | null
  years_of_experience: number | null
  birth_date: string | null
  owner: {
    id: number
    email: string
    name: string
  }
  members: ProjectMember[]
  orderservices: OrderService[]
  service_categories: ServiceCategory[]
  country: CountryInformation | null
  phone_number: string | null
  isProfileInfoCompleted: boolean
  isVerificationStepCompleted: boolean
  isAvailabilityCompleted: boolean
  isInstrumentsCompleted: boolean
  isServicesCompleted: boolean
}

export interface MusicProjectInvitation {
  id: number
  band_name: string
  is_expired: boolean
  email: string
  status: string
  message: string | null
  expires_at: string
  responded_at: string | null
  music_project: number
  invited_user: number | null
  inviter: number
}