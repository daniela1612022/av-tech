import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio 100% estático: `npm run build` genera la carpeta `out/`,
  // lista para subir a cualquier hosting (Hostinger compartido incluido).
  output: "export",
  trailingSlash: true,
  // La exportación estática no tiene servidor de imágenes.
  images: { unoptimized: true },
  // Esta app vive dentro del repo de AV-Tech: su raíz es esta carpeta.
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
