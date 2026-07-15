# Barbaric — Web multipágina

Web para **Barbaric**, bar de vinos naturales y cocina de mercado en Calle de Santander, 8, Jesús (Valencia).
Generada con el kit `web-scrolling`. Datos reales extraídos de Google Maps, Instagram (@barbaric.ptx) y prensa gastronómica (ver fuentes abajo).

## Estructura (5 páginas)
- `index.html` — Inicio
- `carta.html` — Carta por categorías (tabs)
- `galeria.html` — Galería (lightbox, sin textos sobre las fotos)
- `resenas.html` — Valoración real de Google + enlace a reseñas
- `contacto.html` — Mapa, horario, teléfono, redes, reserva
- `assets/styles.css`, `assets/app.js`, `assets/img/*.webp` (compartidos)

## Funcionalidades
- Selector de idioma **ES / EN** (persistente, autodetección), incluida la carta.
- Indicador discreto **Abierto / Cerrado / Próxima apertura** (abajo-izquierda) calculado con el horario real.
- Botón flotante de **WhatsApp** (abajo-derecha) enlazado al teléfono.
- Carta organizada por categorías con navegación por pestañas, con precios reales.
- Galería con lightbox, 23 fotos reales, `loading="lazy"`.
- Imágenes optimizadas a **WebP** (~1,8 MB en total).
- Mapa de Google con carga diferida tras consentimiento.
- Reservas: botón **"Reservar mesa"** en la cabecera (desktop y móvil, todas las páginas) y en `contacto.html#reservar`, que abren el widget de TheFork en pestaña nueva. Se probó incrustarlo en un `<iframe>`, pero TheFork se autobloquea con un mensaje anti-bot en cuanto detecta que está dentro de un frame (le pasa a cualquier visitante, no es un problema de nuestro scraping) — por eso se enlaza en vez de incrustarlo.
- Vídeo de fondo en el hero de Inicio (`assets/hero.mp4`, fuego/brasa en cocina profesional — vídeo de stock elegido por el cliente, no es del local real). 4,2s en loop silencioso, ~1 MB, con `assets/img/hero-poster.webp` como imagen de respaldo/poster.
- Favicon propio (`assets/img/favicon-*.png`, `apple-touch-icon.png`) generado del logo circular real.
- Responsive, menú móvil desplegable, contraste alto, sin emojis.

## Datos reales y fuentes
- Dirección: Calle de Santander, 8, Jesús · 46017 Valencia (Google Maps)
- Teléfono: 607 55 49 21 (Google Maps)
- Instagram: @barbaric.ptx (dado por el cliente; 8.087 seguidores en el scraping)
- Valoración Google: **4,7 ★** — Google Maps no expone el nº de reseñas ni el texto individual en vista anónima ("limited view"); por eso Reseñas enlaza directamente a Google Maps en vez de citar reseñas inventadas.
- Horario: fuente = bio de Instagram ("M - S 20:00/00:00" → interpretado como Martes-Sábado 20:00-00:00, cerrado domingo y lunes), cruzado con Google Maps que confirmó miércoles 20:00-24:00.
- Reservas: TheFork (URL proporcionada por el cliente), enlazada en home y contacto.
- Equipo: chef Álex Sánchez Beseler, vinos Julia Dewald (fuente: prensa gastronómica, ver abajo).
- **Carta (Entrantes/Platos/Dulces) con precios reales**: transcrita de la foto de la carta en PDF que facilitó el cliente (fuente primaria, la más fiable de todas — sustituye a los platos que se habían inferido de blogs en la primera versión). IVA incluido, según indica la propia carta.
- Vinos naturales: sin precios (no venían en el PDF de la carta de comida); se indica que la selección se confirma en la barra del día.
- Cita de prensa en Reseñas: paráfrasis atribuida a ojoalplato.com (no es una reseña de cliente).

Fuentes consultadas: thefork.es, tripadvisor.com, ojoalplato.com, eltipoquenuncacenaencasa.com, mymenuweb.com.

## Fotos
- 22 fotos reales descargadas de Instagram @barbaric.ptx (verificadas visualmente, todas del propio local).
- 1 foto de fachada real de Google Maps.
- Logo circular real de Instagram.
- `img/` contiene los originales sin optimizar (no se sirven; backup). `assets/img/*.webp` son las servidas.

## Pendiente antes de publicar
- **Datos legales** (NIF, razón social) para aviso legal RGPD/LSSICE.
- Confirmar con el cliente si el horario del lunes es realmente cerrado (se ha interpretado "M" de la bio de Instagram como "Martes"; si "M" fuera "lunes" en su notación interna, habría que abrir también los lunes).
- Nº de reseñas de Google no disponible por scraping anónimo — si el cliente quiere mostrar reseñas de clientes con nombre, tendría que facilitarlas él mismo o dar acceso a la cuenta de Google Business.
- Dominio propio: no se ha encontrado una web propia de Barbaric (usan directamente el widget de TheFork como "web" en Google Maps).
- La carta puede cambiar de mes a mes (cocina de mercado) — actualizar `MENU` en `assets/app.js` cuando el cliente confirme cambios.

## Notas de scraping
- Google Maps mostró una vista "limited view" para el navegador anónimo/headless (banner "You're seeing a limited view of Google Maps"), lo que impidió extraer más de 1 foto, el nº de reseñas, el texto de reseñas individuales y el horario completo de la semana desde Maps directamente.
- TheFork y TripAdvisor bloquearon el scraping automatizado (CAPTCHA/403 por IP de centro de datos). No se insistió para no vulnerar sus términos de uso.
- Ante esta limitación, se priorizó Instagram (fuente pública, sin bloqueo) y prensa gastronómica ya indexada, cruzando siempre al menos dos fuentes para cualquier dato de carta.
