# Sitio web de MASEGTRA

Sitio estático de una sola página, publicado con GitHub Pages en https://masegtra.com.

- `index.html`: todo el sitio (HTML y CSS en un solo archivo, sin JavaScript ni formularios).
- `404.html`: página para enlaces que no existen.
- `img/`: imágenes optimizadas que usa el sitio (PNG y WebP) y `og-masegtra.png`, la imagen que aparece al compartir el enlace.
- `fuentes/`: Montserrat y Source Sans 3 servidas desde el propio sitio, con su licencia OFL.
- `favicon.png`, `apple-touch-icon.png`: íconos. `masegtra-logo.png`, `masegtra-simbolo.png` y `ukan-logo.png` son los originales de marca en alta resolución.
- `robots.txt`, `sitemap.xml`: para buscadores. `.well-known/security.txt`: a quién reportar un problema de seguridad (vence el 31-dic-2027, hay que renovarlo).
- `.nojekyll`: GitHub Pages publica los archivos tal cual, sin procesarlos.

Este repositorio es **público**: aquí solo va el sitio. Nada de secretos, datos de clientes ni código de UKAN.

Para cambiar un texto: editar `index.html`, hacer commit en `main` y esperar 1 o 2 minutos.

## Reglas del sitio

- Todo se sirve desde el propio dominio: la política de seguridad de contenido (CSP) en `index.html` bloquea scripts y recursos de otros sitios. Si algún día se agrega un script o un servicio externo, hay que ajustar la CSP.
- Las cifras de la Res. 0312 (7, 21 y 60 estándares) y los tableros de ejemplo son ilustrativos; los tableros dicen "datos ficticios".
- El movimiento al desplazarse se apaga solo si la persona pidió menos movimiento en su sistema.
