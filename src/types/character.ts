export interface Character {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  image: string
  url: string
  species: string
}

export interface CharacterApiResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}
