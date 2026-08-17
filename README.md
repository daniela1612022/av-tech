# AV-Tech

Sitio web corporativo de **AV-Tech**, empresa de desarrollo de software
personalizado, inteligencia artificial, consultoría tecnológica y
automatización de procesos.

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)

## Estructura del proyecto

```
src/
  app/                 Rutas y layout raíz (App Router)
    layout.tsx         Layout global + metadata SEO
    page.tsx           Página principal (ensambla las secciones)
    globals.css         Estilos globales / Tailwind
  components/
    layout/            Header y Footer
    sections/           Hero, Servicios, Proceso, Nosotros, Contacto
    ui/                 Componentes reutilizables (Container, Icon, etc.)
  config/
    site.ts             Datos del sitio: navegación, servicios, textos
```

Para agregar o editar contenido (servicios, textos, datos de contacto,
enlaces de navegación), el punto de partida es
[src/config/site.ts](src/config/site.ts).

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm run start
```
