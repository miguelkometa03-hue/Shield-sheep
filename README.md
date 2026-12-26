# Shield Sheep

Tienda estática en `public/`, publicada con GitHub Pages. Datos y acceso en Supabase.

## Publicar el sitio (una sola vez)
En GitHub: **Settings → Pages → Source: GitHub Actions**. Cada cambio en `main` se publica solo.

## Administrador (una sola vez)
1. En Supabase: **Authentication → Users → Add user → Create new user** (correo y contraseña nueva).
2. Dar permiso de administrador a ese usuario (tabla `admins`, columna `user_id`).
3. En Supabase: **Edge Functions → Secrets**, crear `GITHUB_TOKEN`: token *fine-grained* solo para este
   repositorio, con `Contents` y `Pull requests` en lectura y escritura.

## Instalar en el celular
Abrir el sitio y elegir **Instalar app** (menú) o, en iPhone, Compartir → Añadir a inicio.

## Probar en local
`python3 -m http.server -d public 8000`
