import rick from '../assets/rick.png'

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="flex items-center justify-center sm:justify-start mb-6">
          <img
            src={rick}
            alt="Rick & Morty"
            className="h-40 w-auto object-contain"
          />
        </div>
      <p className="text-slate-400">Lo siento, pero tu opinión significa muy poco para mí. </p>
      <p className="text-slate-500 text-sm">Prueba con otro nombre</p>
    </div>
  )
}
