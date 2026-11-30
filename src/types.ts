export type CategoryId =
  | 'coast'
  | 'mountain'
  | 'city'
  | 'food'
  | 'culture'
  | 'wildlife'
  | 'other'

export interface LatLng {
  lat: number
  lng: number
}

export interface PlaceInfo {
  name: string
  region?: string
  country?: string
}

export interface Coordinates extends LatLng {

  accuracy?: number | null
  altitude?: number | null

  heading?: number | null
}

export interface PhotoRecord {
  id: string

  blob: Blob

  thumb: Blob
  width: number
  height: number
  bytes: number
  source: 'camera' | 'library'
  capturedAt: number
}

export interface Entry {
  id: string
  title: string
  notes: string
  category: CategoryId

  rating: number

  visitedAt: number
  createdAt: number
  updatedAt: number
  place: PlaceInfo
  coords: Coordinates | null
  photo: PhotoRecord | null
}

export type EntryDraft = Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>

export interface PlaceCacheRecord {
  key: string
  place: PlaceInfo
  fetchedAt: number
}

export interface JournalSummary {
  entries: number
  places: number
  photos: number
  distanceKm: number
  countries: string[]
  regions: string[]
  categories: Record<CategoryId, number>
  averageRating: number
  firstVisit: number | null
  lastVisit: number | null
}

export interface MonthBucket {
  key: string
  label: string
  count: number
}
