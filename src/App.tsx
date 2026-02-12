import { useState, useEffect, useCallback } from 'react'
import { fetchCharacters, searchCharacters } from './api/characters'
import type { Character } from './types/character'
import { CharacterCard } from './components/CharacterCard'
import { SearchInput } from './components/SearchInput'
import { LoadingState } from './components/LoadingState'
import { ErrorState } from './components/ErrorState'
import { EmptyState } from './components/EmptyState'
import logo from './assets/logo.png'

const SEARCH_DEBOUNCE_MS = 300

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)

  const loadData = useCallback(async (query: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = query.trim() ? await searchCharacters(query) : await fetchCharacters()
      setCharacters(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ha ocurrido un error')
      setCharacters([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData(debouncedSearch)
  }, [debouncedSearch, loadData])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <header className="py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-6">
  <img
    src={logo}
    alt="Rick & Morty"
    className="h-40 w-auto object-contain"
  />
</div>
          <p className="text-slate-400 text-center mb-6">
            Explora los personajes del mundo de Rick & Morty
          </p>
          <div className="flex justify-center">
            <SearchInput value={search} onChange={setSearch} />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        {loading && <LoadingState />}
        {!loading && error && (
          <ErrorState message={error} onRetry={() => loadData(debouncedSearch)} />
        )}
        {!loading && !error && characters.length === 0 && <EmptyState />}
        {!loading && !error && characters.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
