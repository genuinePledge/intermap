# intermap

Interactive 3D educational map built with Tauri and CesiumJS.

## Stack

- **Frontend**: React 19, TypeScript, Vite 7, Tailwind CSS 4
- **3D Globe**: CesiumJS 1.141
- **Desktop Shell**: Tauri v2 (Rust backend)
- **Package Manager**: pnpm

## Development

```sh
pnpm dev              # Vite dev server on port 1420
pnpm build            # TypeScript check + production build
pnpm tauri dev        # Full Tauri app in dev mode
pnpm tauri build      # Production Tauri bundle
```

## Project Structure

```
src/
  config/cesium.ts              # Cesium Ion token, viewer defaults
  hooks/useCesium.ts            # React context + hook for Viewer instance
  components/
    CesiumViewer/index.tsx      # Cesium Viewer lifecycle component
  App.tsx                       # Root layout
src-tauri/
  src/lib.rs                    # Tauri commands
  src/main.rs                   # Rust entry point
  tauri.conf.json               # Window settings, build config
  capabilities/                 # Tauri v2 permission model
```

## Cesium Ion Token

Copy `.env.example` to `.env` and set your Cesium Ion access token (free at [ion.cesium.com](https://ion.cesium.com)).
