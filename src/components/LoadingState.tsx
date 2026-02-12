export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4" role="status" aria-label="Cargando">
      <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
      <p className="text-slate-400">¡Está transfiriendo datos, Morty! No seas un imbécil, la tecnología necesita tiempo para no explotar, burp.</p>
    </div>
  )
}
