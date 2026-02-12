import type { Character } from '../types/character'

interface CharacterCardProps {
  character: Character
}

const statusColors: Record<string, string> = {
  Alive: 'bg-emerald-500',
  Dead: 'bg-red-500',
  unknown: 'bg-slate-400',
}

export function CharacterCard({ character }: CharacterCardProps) {
  const statusColor = statusColors[character.status] ?? 'bg-slate-400'

  return (
    <article className="bg-slate-800/80 rounded-xl overflow-hidden border border-slate-700/50 shadow-lg hover:border-cyan-500/50 transition-colors duration-300">
      <div className="aspect-square overflow-hidden bg-slate-900">
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="font-bold text-lg text-white truncate" title={character.name}>
          {character.name}
        </h2>
        <p className="text-slate-400 text-sm mt-1">{character.species}</p>
        <div className="flex items-center gap-2 mt-2">
          <span
            className={`w-2 h-2 rounded-full ${statusColor}`}
            aria-hidden
          />
          <span className="text-slate-300 text-sm">{character.status}</span>
        </div>
      </div>
    </article>
  )
}
