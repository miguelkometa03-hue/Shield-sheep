# Shield Sheep

Tienda estática (`public/`) y una API pequeña (`worker/`) en Cloudflare Workers.

## Cómo se publica un cambio de catálogo
1. Entrar a `/admin.html`, editar productos (quedan como borrador en el navegador).
2. En **Publicar**, enviar el pull request.
3. Revisarlo y aprobarlo en GitHub. Con el repositorio conectado al Worker, Cloudflare vuelve a desplegar.

Las imágenes no se suben al repositorio: se usan enlaces `https` (Cloudinary o Cloudflare).

## Configuración en Cloudflare (una sola vez)
- Conectar el Worker `sheepshield01` a este repositorio, rama `main`.
- Secreto `ADMIN_PASSWORD`: una contraseña nueva y larga.
- Secreto `GITHUB_TOKEN`: token *fine-grained* limitado a este repositorio, con permisos
  `Contents: Read and write` y `Pull requests: Read and write`.

## Probar en local
`npx wrangler dev` (los secretos locales van en `.dev.vars`, que no se sube).
