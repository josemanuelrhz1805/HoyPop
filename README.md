# HoyPop: guía para publicarla gratis en GitHub Pages

Esta carpeta es la web completa, lista para subir. Contiene:

- `index.html`: la web (todo el código está dentro).
- `manifest.webmanifest`: lo que permite instalarla como app.
- `sw.js`: lo que hace que funcione sin internet.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`: los iconos.

## Publicarla (unos 5 minutos)

1. Crea una cuenta gratis en https://github.com (si no tienes).
2. Arriba a la derecha pulsa **+ → New repository**. Ponle de nombre `hoypop`, márcalo como **Public** y pulsa **Create repository**.
3. En la página del repositorio pulsa **uploading an existing file**. Arrastra **todos los archivos de esta carpeta** (no la carpeta, sino lo que hay dentro) y pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En "Build and deployment", Source: **Deploy from a branch**. Branch: **main** y carpeta **/ (root)**. Pulsa **Save**.
5. Espera 1 o 2 minutos. Arriba de esa misma página aparecerá tu dirección, parecida a `https://TU-USUARIO.github.io/hoypop/`.

## Instalarla como app

- **Android (Chrome):** abre la dirección, menú de los tres puntos, **Instalar aplicación**.
- **iPhone (Safari):** abre la dirección, botón **Compartir**, **Añadir a pantalla de inicio**.
- **Ordenador (Chrome o Edge):** icono de instalar en la barra de direcciones.

## Modo sin internet

Abre la web **una vez con conexión**. A partir de ahí se guarda en el dispositivo y también abre sin internet. Los datos que apuntes se guardan siempre en el propio dispositivo.

## Importante antes de enseñársela a nadie

- Los datos se guardan **por dirección web**. Si cambias la dirección (por ejemplo, de `github.io` a un dominio propio), cada persona empezaría de cero. Elige la dirección definitiva primero. Si hay que mover datos, usa **Ajustes → Copia de seguridad**.
- Las copias de seguridad se pueden **copiar como texto** o **descargar como archivo** y restaurar desde ahí.
- En iPhone, el sistema puede borrar los datos de webs que llevan muchas semanas sin abrirse. Haz copias de vez en cuando.

## Actualizar la web más adelante

1. En el repositorio, abre `index.html`, pulsa el lápiz, pega el nuevo código y confirma. Lo mismo con cualquier otro archivo que cambie.
2. En `sw.js`, cambia `hoypop-v1` por `hoypop-v2` (y así sucesivamente) para forzar que todos reciban la nueva versión.
3. Los usuarios verán los cambios la segunda vez que abran la app.
