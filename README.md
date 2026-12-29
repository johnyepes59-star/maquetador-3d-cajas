# Maquetador 3D de cajas — Netlify

Esta versión añade publicación de maquetas mediante enlace público y un visor adaptable a móvil.

## Archivos
- `index.html`: editor y visor público (`?p=ID`).
- `netlify/functions/projects.mjs`: API de publicación/consulta.
- `netlify.toml`: configuración de Netlify.
- `package.json`: dependencias y comandos.

## Despliegue
1. Sube todo el contenido de esta carpeta a un repositorio GitHub.
2. Conecta el repositorio a tu sitio de Netlify.
3. Netlify detectará `netlify.toml`, instalará dependencias y desplegará la función.
4. En el editor, carga una maqueta y pulsa **Publicar y copiar enlace del cliente**.

Las maquetas se guardan en Netlify Blobs y cualquier persona con el enlace puede verlas. El enlace no requiere inicio de sesión. No publiques información confidencial en las maquetas.

## Desarrollo local
`npm install` y luego `npm run dev`.

Nota: para desplegar Functions no basta con subir únicamente `index.html`; Netlify debe ejecutar el proceso de despliegue que empaqueta la carpeta `netlify/functions`. La conexión con GitHub es la opción recomendada.
