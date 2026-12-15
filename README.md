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

GitHub Pages conecta frani.be directamente con `G-KMN89B4EGH` mediante `gtag.js`. La etiqueta registra la visita inicial automáticamente y los eventos del portafolio se envían a GA4 sin configurar etiquetas en Tag Manager. No añadas un segundo fragmento ni un `page_view` manual.

El sitio solo carga Google después de aceptar. Se puede retirar el permiso en el pie de página. Respeta Do Not Track y Global Privacy Control. En desarrollo y en compilaciones locales sin ID no se carga Google. Para probar el aviso sin mezclar tráfico con producción, usa un flujo de pruebas: `PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX npm run build` y luego `npm run preview`.

Para cambiar el destino, define `PUBLIC_GA_MEASUREMENT_ID` en **Settings > Secrets and variables > Actions > Variables** y vuelve a desplegar. Si prefieres usar Tag Manager en lugar de GA4 directo, define solo `PUBLIC_GTM_CONTAINER_ID` (por ejemplo, `GTM-T4HT89GC`). Si hay dos IDs explícitos, tiene prioridad GA4 y no se carga el contenedor.

### Solo si se usa Tag Manager

1. En **Google Analytics > Administrar > Flujos de datos**, abre el flujo web de frani.be y copia el **ID de medición** (`G-...`).
2. En Tag Manager, crea una **Etiqueta de Google** con ese ID y el activador **Inicialización: todas las páginas**. Esta etiqueta mide las visitas. No añadas otra etiqueta para `page_view`.
3. Para las interacciones, crea una sola **Google Analytics: evento de GA4** con el mismo ID. Usa la variable integrada `{{Event}}` como nombre del evento y un activador **Evento personalizado** con coincidencia por expresión regular:

   ```text
   ^(book_call|contact_channel|contact_click|download_cv|download_paper|experience_filter|experience_index|experience_open|experience_step|experience_view|explore_experience|explore_projects|explore_services|generate_lead|language_change|menu_toggle|navigate|project_screens|project_source|project_visit|projects_index|read_paper|screenshot_full|screenshot_open|screenshot_step|services_index|social_click|talks_index|theme_change|view_project|view_service|watch_talk)$
   ```

4. Para enviar contexto, crea variables de capa de datos para `site_language`, `ui_section`, `ui_label`, `ui_state` y `method`. Asigna cada variable al parámetro del mismo nombre en la etiqueta de evento. Evita recoger URLs de contacto y valores de formularios con etiquetas adicionales o Medición mejorada.
5. Prueba en **Vista previa**: al rechazar no se carga el contenedor; al aceptar debe aparecer una visita y, al abrir un proyecto, un solo `view_project`. Comprueba los eventos en DebugView de GA4 y usa **Enviar > Publicar** en Tag Manager.

### Interpretar los eventos

En **Flujos de datos > Web > Medición mejorada**, conviene desactivar clics salientes, descargas, búsquedas internas e interacciones con formularios. El sitio no tiene buscador y ya mide las acciones relevantes sin incluir datos de contacto. Para no enviar términos de búsqueda a Google, no se carga la etiqueta en páginas cuya URL contenga `q`, `s`, `search`, `query` o `keyword` como parámetro.

- `generate_lead` registra una respuesta exitosa de Formspree, no el clic en Enviar. Márcalo como evento clave en GA4.
- `book_call` registra la apertura del calendario, no una reserva confirmada. `contact_channel` y `social_click` identifican el canal sin incluir direcciones ni teléfonos.
- `view_project`, `project_visit`, `screenshot_open`, `view_service`, `download_cv`, `experience_filter`, `experience_view`, `language_change` y `theme_change` miden acciones de navegación.
- `read_paper` y `download_paper` distinguen los clics para abrir y descargar el manuscrito. No miden la lectura ni confirman que la descarga haya finalizado.
- Para segmentar informes, registra `site_language`, `ui_section`, `ui_label` y `ui_state` como dimensiones personalizadas de evento. Los eventos propios no incluyen los campos del formulario.
