# AppClientesReact — React + Supabase + Vercel

Aplicación SPA de gestión de clientes desarrollada con **React 19**, **Ionic Framework 9**, **TypeScript**, **Bootstrap 5** y **Supabase (PostgreSQL BaaS)**.

## Retos implementados

1. **Conexión con Supabase**: cliente `@supabase/supabase-js` configurado mediante variables de entorno (`VITE_SUPABASE_URL` y `VITE_SUPABASE_KEY`) con verificación automática en consola (`conexión correcta` + metadatos de la conexión).
2. **Navegación y páginas**:
   - **Ver clientes** (`/clients`): tabla conectada en tiempo real a la tabla `public.clients` de Supabase.
   - **Añadir clientes** (`/clients/new`): formulario reactivo validado para insertar registros en `public.clients`.
   - **About** (`/about`): descripción técnica del proyecto, recurso gráfico en formato `.webp` y vídeo embebido de YouTube.
3. **Control de versiones en GitHub**: `.gitignore` excluyendo `/node_modules` y `.env`.
4. **Despliegue en Vercel**: variables de entorno configuradas en producción y reglas SPA (`vercel.json`).

## Ejecución local

```bash
cp .env.example .env
npm install
npm run dev
```
