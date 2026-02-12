import type { Character, CharacterApiResponse } from '../types/character'

const API_BASE = 'https://rickandmortyapi.com/api'

export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(`${API_BASE}/character`)
  if (!response.ok) {
    throw new Error('Error al cargar los personajes')
  }
  const data: CharacterApiResponse = await response.json()
  return data.results.slice(0, 20)
}

export async function searchCharacters(name: string): Promise<Character[]> {
  if (!name.trim()) {
    return fetchCharacters()
  }
  const response = await fetch(`${API_BASE}/character?name=${encodeURIComponent(name)}`)
  if (!response.ok) {
    if (response.status === 404) return []
    throw new Error('Error al buscar personajes')
  }
  const data: CharacterApiResponse = await response.json()
  return data.results.slice(0, 20)
}
