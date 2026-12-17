# Clínica Dental San Martín de Porres — web (Vue 3 + Vite)

Web publicada en GitHub Pages: https://meripolino03-rori.github.io/vue-clinica/

## Comandos

```sh
npm install        # instalar dependencias
npm run dev        # servidor local con recarga (http://localhost:5173/vue-clinica/)
npm run build      # compila a /dist + genera páginas por ruta, 404.html, sitemap y robots
npm run preview    # ver la versión compilada
```

Cada `git push` a `main` publica automáticamente (`.github/workflows/deploy.yml`).

## Datos de la clínica

Teléfono, WhatsApp, horarios, dirección, redes, RUC, ID de Google Analytics, etc. se editan en
**un solo archivo**: `src/config/site.js`.

## Checklist antes de lanzar (20 puntos)

| # | Punto | Estado / dónde |
|---|-------|----------------|
| 1 | Aviso legal | `/aviso-legal` — completar razón social y RUC en `site.js` |
| 2 | Política de privacidad | `/politica-de-privacidad` (Ley 29733 y DS 016-2024-JUS) |
| 3 | Aviso de cookies | Banner `CookieBanner.vue` + `/politica-de-cookies` |
| 4 | Forzar HTTPS | GitHub → Settings → Pages → marcar **Enforce HTTPS** |
| 5 | Meta títulos y descripciones | Por ruta en `router/index.js` + HTML estático por página (`scripts/postbuild.mjs`) |
| 6 | Datos estructurados | JSON-LD `Dentist` inyectado en todas las páginas |
| 7 | Sitemap y robots.txt | Generados en el build. Enviar sitemap en Google Search Console |
| 8 | Ficha de Google | **Manual**: crear/verificar Perfil de Empresa en Google y enlazar la web |
| 9 | Favicon | `public/favicon.ico`, `apple-touch-icon.png`, iconos 192/512 |
| 10 | Texto alternativo | Alts descriptivos; iconos decorativos con `alt=""` |
| 11 | Imágenes comprimidas | Todas en WebP (de 18,6 MB a 0,75 MB) |
| 12 | Velocidad | Rutas con carga diferida, `loading="lazy"`, hero con `fetchpriority` |
| 13 | Contraste | Botones WhatsApp `#15803d`, textos del footer y grises corregidos |
| 14 | Móvil | Revisado a 390 px |
| 15 | Página 404 | `NotFoundView.vue` + `404.html` |
| 16 | Enlaces rotos | Arreglado "Nuestra historia", recarga de rutas y fotos de adultos |
| 17 | Formularios anti-spam | Campo trampa, tiempo mínimo, límite de envíos, bloqueo de enlaces |
| 18 | WhatsApp visible | Botón flotante fijo en todas las páginas |
| 19 | Analítica | GA4 tras consentimiento: pegar ID en `site.js` → `gaId` |
| 20 | Una sola llamada a la acción | "Agendar cita por WhatsApp" en toda la web |

## Blog (Google Sheets)

Los artículos se escriben en la hoja **"Blog - Clínica Dental San Martín de Porres"** de Google Drive
(pestaña `Articulos`; instrucciones en la pestaña `Instrucciones`).

- Un artículo se publica al poner **Sí** en la columna *Publicar*. Aparece en la web en unos 5 minutos.
- La web lee la hoja desde el navegador (`src/composables/useArticulos.js`).
- Al construir (`npm run build`), `scripts/fetch-blog.mjs` descarga la hoja y guarda una copia en
  `src/data/blog.generated.js`, para generar la página de cada artículo (SEO) y el sitemap.
  Si Google no responde, se usa la última copia.
- GitHub reconstruye la web cada día a las 6:00 (hora de Perú), ver `.github/workflows/deploy.yml`.
- El ID de la hoja está en `src/data/blogSheet.js`. La hoja debe seguir compartida como
  "Cualquier persona con el enlace: lector".
