# ML Global Consultores — sitio web

Sitio de una sola página para ML Global Consultores SAS. Es independiente del sitio de AV-Tech que está en la raíz de este repositorio.

## Editar el contenido

Todo el texto está en `src/content/site.ts`: misión, visión, servicios, pilares, fundadoras y datos de contacto.

**Antes de publicar**, completa el objeto `contact` (correo y WhatsApp). Mientras esté vacío, el formulario de contacto no puede enviar.

## Desarrollo

```bash
npm install
npm run dev
```

## Publicar

```bash
npm run build
```

Genera la carpeta `out/` con HTML, CSS y JS estáticos. Sube su contenido a `public_html` en Hostinger (o a cualquier hosting estático). No necesita Node.js en el servidor.
