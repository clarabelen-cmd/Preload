# Preloader React (estilo studio)

Este proyecto incluye un **preloader full-screen** inspirado en sitios tipo agencia (entrada de logo + transición de color + salida suave).

## Personaliza tu logo y colores

### 1) Logo

Reemplaza este archivo:

- `public/logo.svg`

Puedes usar SVG, PNG o WebP.  
Si cambias el nombre del archivo, actualiza la ruta en `src/brand.js`.

### 2) Colores y texto

Edita `src/brand.js`:

```js
export const brand = {
  name: "Tu Marca",
  logoSrc: "/logo.svg",
  colors: {
    background: "#070b16",
    surface: "#05070e",
    accent: "#ddf694",
    text: "#f5f7ff",
    mutedText: "#93a0bd",
  },
  preloader: {
    loadingLabel: "cargando experiencia",
    minDurationMs: 1700,
    maxDurationMs: 5000,
    exitDurationMs: 900,
  },
};
```

## Scripts

- `npm run dev` → entorno local
- `npm run build` → build de producción
- `npm run preview` → preview del build

## Estructura principal

- `src/components/Preloader.jsx` → componente de preload
- `src/components/Preloader.css` → animaciones del preload
- `src/brand.js` → configuración de branding y tiempos
- `src/App.jsx` → integración con la carga de la app
