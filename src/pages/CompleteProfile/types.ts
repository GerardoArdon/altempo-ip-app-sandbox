export interface UploadUserProfile {
    name: string
    link: string,
    album_cover: string | undefined
}

export interface UploadUserProfileAlbum {
    title: string
    cover_image: File
    url_link: string
    type: string
}
export interface UploadUserProfileSingle {
    records: UploadUserProfileSingleRecord[]
}

export interface UploadUserProfileEp {
    records: UploadUserProfileEpRecord[]
}

export interface UploadUserProfileSingleRecord {
    title: string,
    url_link: string,
}

export interface UploadUserProfileEpRecord {
    title: string,
    url_link: string,
}


export interface Single {
    name: string
    link: string
  }
  
export interface Album {
    name: string
    link: string
    cover_image?: string[]
  }
  
export interface Eps {
    name: string
    link: string
  }
  
export interface Interests {
    availability: { id: number, label: string }
    manager_name: string
    manager_number: string
  }
  
export interface combinedProfile {
    albums: Album[]
    singles: Single[]
    eps: Eps[]
    interests: Interests
  }