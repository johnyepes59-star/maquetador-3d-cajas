# Maquetador 3D de cajas — Netlify

Esta versión incluye publicación de maquetas mediante enlace público, visor adaptable a móvil y editor de capas ilimitadas para acabados.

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

Las maquetas se guardan en Netlify Blobs y cualquier persona con el enlace puede verlas. El editor permite crear capas independientes para foil dorado, foil plateado, UV, relieve y ventana; cada capa admite imagen, posición, escala, rotación, intensidad, visibilidad, duplicado y reordenamiento. Las maquetas antiguas con los cinco mapas originales siguen siendo compatibles. El enlace no requiere inicio de sesión. No publiques información confidencial en las maquetas.

## Desarrollo local
`npm install` y luego `npm run dev`.

Nota: para desplegar Functions no basta con subir únicamente `index.html`; Netlify debe ejecutar el proceso de despliegue que empaqueta la carpeta `netlify/functions`. La conexión con GitHub es la opción recomendada.


Nota sobre tamaño: el endpoint mantiene un límite de publicación de 4.5 MB por proyecto para ajustarse al tamaño de solicitud de las funciones de Netlify. Puedes crear tantas capas como necesites, pero las imágenes deben optimizarse para que el proyecto completo no supere ese límite.
