# Sitio web de MASEGTRA

Sitio estático de una sola página, publicado con Cloudflare Pages en https://masegtra.com. Cloudflare publica cada cambio que entra a `main`.

- `index.html`: todo el sitio (HTML y CSS en un solo archivo, sin JavaScript ni formularios).
- `404.html`: página para enlaces que no existen.
- `img/`: imágenes optimizadas que usa el sitio (PNG y WebP) y `og-masegtra.png`, la imagen que aparece al compartir el enlace.
- `fuentes/`: Montserrat y Source Sans 3 servidas desde el propio sitio, con su licencia OFL.
- `favicon.png`, `apple-touch-icon.png`: íconos. `masegtra-logo.png`, `masegtra-simbolo.png` y `ukan-logo.png` son los originales de marca en alta resolución.
- `robots.txt`, `sitemap.xml`: para buscadores. `.well-known/security.txt`: a quién reportar un problema de seguridad (vence el 31-dic-2027, hay que renovarlo).
- `_headers`: cabeceras de seguridad que agrega Cloudflare Pages (este archivo no se publica como página).
- `CNAME` y `.nojekyll`: configuración de GitHub Pages, que queda como respaldo mientras termina el cambio a Cloudflare.

Este repositorio es **público**: aquí solo va el sitio. Nada de secretos, datos de clientes ni código de UKAN.

Para cambiar un texto: editar `index.html`, hacer commit en `main` y esperar 1 o 2 minutos.

## Publicación

- Cloudflare Pages, proyecto conectado a este repositorio: rama `main`, sin comando de compilación (`exit 0`), carpeta de salida `/`.
- Dominios del proyecto: `masegtra.com` y `www.masegtra.com`, con la nube naranja (proxy) de Cloudflare.
- En la zona de Cloudflare: HSTS de 6 meses sin subdominios ni preload, nosniff, y la regla de respuesta "Cabeceras de seguridad".
- Mientras el sitio pase por Cloudflare no se debe apagar el proxy ni quitar el HTTPS, porque HSTS haría que los navegadores no abran el sitio.

## Reglas del sitio

- Al cambiar `css/sitio.css` o `js/sitio.js`, cambiar también su `?v=` en `index.html` (los 8 primeros caracteres de su SHA-256). Los navegadores guardan esos archivos 4 horas y, sin ese cambio, quien ya visitó el sitio ve la página nueva con el código viejo.
- Todo se sirve desde el propio dominio: la política de seguridad de contenido (CSP) en `index.html` bloquea scripts y recursos de otros sitios. Si algún día se agrega un script o un servicio externo, hay que ajustar la CSP.
- Las cifras de la Res. 0312 (7, 21 y 60 estándares) y los tableros de ejemplo son ilustrativos; los tableros dicen "datos ficticios".
- Citas: el botón abre un correo mientras `PAGINA_DE_CITAS` (en `js/sitio.js`) esté vacía. Al poner la dirección de Microsoft Bookings, cambian solos el botón, su texto y el aviso de datos del pie. Es un enlace, no un marco: la CSP no cambia.
- El movimiento al desplazarse se apaga solo si la persona pidió menos movimiento en su sistema.
