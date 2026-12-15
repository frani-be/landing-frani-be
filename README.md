# frani.be

Portafolio de Frani B. Astro genera HTML estático en español (`/`) e inglés (`/en/`), con Tailwind CSS y fuentes locales. GitHub Pages publica `main` con el dominio configurado en `public/CNAME`.

## Desarrollo

Usa Node 22.12 o posterior y npm desde la raíz del proyecto.

```sh
npm ci
npm run dev
```

Antes de publicar, ejecuta `npm run check`, `npm run build` y `npm run preview`. La compilación genera las rutas de ambos idiomas y `dist/sitemap-index.xml`. El ajuste de `@emnapi/runtime` en `package.json` mantiene compatibles las dependencias de WebAssembly de `astro check`.

## Añadir un proyecto

1. Duplica el tipo de caso adecuado en `public/data/projects.json` y `public/data/projects.en.json`. Mantén el mismo orden, `id`, año, enlaces, nombres de imágenes y tecnologías. Traduce los textos, incluidas las descripciones alternativas y los pies de imagen.
   - Sitios: `links.demo` apunta al sitio y `role` describe el trabajo de quien figura en `credits`. Para una guía docente, `course` indica el nombre oficial del curso, `client` la institución y `credits` la persona que lo dicta.
   - Investigaciones: en lugar de `links.demo` y `credits`, usa `paper` con `title`, `authors` en el orden original, `keywords` traducidas, `language` y `pdf`. Guarda la copia de lectura en `public/documents/`. La plantilla usa la portada sin dispositivos y genera los créditos y los datos de `ScholarlyArticle`.
2. Guarda las capturas o láminas WebP en `public/images/projects/<id>/`. Usa el nombre sin extensión en `image` y `screens[].image`. Exporta a escala 3× y guarda el original sin pérdida ni sufijo para el visor. Genera cada variante directamente desde el original, sin ampliar miniaturas:
   - Portada y escritorio: 1440 × 900 a 3× (4320 × 2700 px). Anchos: `-sm` 720, `-md` 1080, `-lg` 1440 y `-xl` 2160 px.
   - Móvil (`mobile: true`): 390 × 844 a 3× (1170 × 2532 px). Anchos: `-xs` 144, `-sm` 288 y `-md` 576 px.
3. Añade `share.jpg` (1200 × 630) para las tarjetas sociales. Activa `featured` si el proyecto debe salir en el inicio. `coverPattern: "network"` cambia las curvas de la portada por una red de puntos. Si corresponde, usa `service` y `serviceLabel` para enlazar un servicio publicado.
4. Revisa `/proyectos/<id>/`, `/en/proyectos/<id>/` y actualiza las referencias en `public/llms.txt`. El listado, las páginas, sus datos estructurados y el sitemap se generan en el build.

## Google Analytics 4

En GitHub, crea `PUBLIC_GA_MEASUREMENT_ID` en **Settings > Secrets and variables > Actions > Variables** con el ID de medición del flujo web de GA4 y vuelve a ejecutar el despliegue. Es un identificador público, no una clave de API. Para probarlo localmente, define la misma variable en `.env.production` antes de compilar y usa `npm run preview`.

Sin ID o en modo desarrollo no se muestra el aviso ni se carga Google. En producción, el sitio pide permiso antes de cargar la etiqueta y permite retirarlo en el pie de página. Respeta Do Not Track y Global Privacy Control.

- `generate_lead` registra una respuesta exitosa de Formspree, no el clic en Enviar. Márcalo como evento clave en GA4. Desactiva las interacciones automáticas con formularios en Medición mejorada si no quieres registrar intentos.
- `book_call` registra la apertura del calendario, no una reserva confirmada. `contact_channel` y `social_click` identifican el canal sin incluir direcciones ni teléfonos.
- `view_project`, `project_visit`, `screenshot_open`, `view_service`, `download_cv`, `experience_filter`, `experience_view`, `language_change` y `theme_change` miden acciones de navegación.
- `read_paper` y `download_paper` distinguen los clics para abrir y descargar el manuscrito. No miden la lectura ni confirman que la descarga haya finalizado.
- Para segmentar informes, registra `site_language`, `ui_section`, `ui_label` y `ui_state` como dimensiones personalizadas de evento. Los eventos propios no incluyen los campos del formulario.
