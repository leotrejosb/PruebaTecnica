# Rick & Morty — Personajes

Aplicación React que consume la [Rick & Morty API](https://rickandmortyapi.com) para listar y buscar personajes.

## Stack

- **React** + **TypeScript**
- **TailwindCSS** para estilos
- **Vite** como bundler
- **Fetch** para consumir la API

## Requisitos cubiertos

- ✅ Listado de los primeros 20 personajes
- ✅ Cada card muestra: imagen, nombre, especie, estado
- ✅ Buscador en tiempo real (filtra por nombre con debounce)
- ✅ Estados: Loading, Error, Empty
- ✅ Diseño responsive (mobile-first)

## Ejecutar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Estructura del proyecto

```
src/
├── api/          # Servicios para consumir la API
├── components/   # Componentes reutilizables
├── types/        # Tipos TypeScript
├── App.tsx       # Componente principal
├── main.tsx      # Punto de entrada
└── index.css     # Estilos globales (Tailwind)
```
