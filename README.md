# Museo Arocena Dining App

Aplicación web para el restaurante del **Museo Arocena** en Torreón, Coahuila. Construida con **Next.js 15**, **Tailwind CSS** y **Supabase**, basada en diseños generados con **Google Stitch**.

## Pantallas

| Ruta | Descripción |
|------|-------------|
| `/` | Carta & Experiencias — menú completo del restaurante |
| `/reservacion` | Formulario de reservación para Art & Dine Night |

## Stack

- **Framework:** Next.js 15 (App Router)
- **Estilos:** Tailwind CSS — tema *Arocena Nocturne* (modo oscuro)
- **Tipografía:** Playfair Display + Plus Jakarta Sans (Google Fonts)
- **Base de datos:** Supabase (tabla `reservaciones`)
- **Diseños:** Google Stitch

## Variables de entorno

Crea un archivo `.env.local` en la raíz con:

```env
NEXT_PUBLIC_SUPABASE_URL=https://hxvoffupyryushirxaco.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Deploy

El proyecto está configurado para desplegarse en **Vercel**. Asegúrate de agregar las variables de entorno en el panel de Vercel antes de hacer build.

## Supabase

La tabla `reservaciones` debe existir con la siguiente estructura:

| Columna | Tipo |
|---------|------|
| id | uuid (PK, default gen_random_uuid()) |
| nombre | text |
| whatsapp | text |
| email | text |
| personas | integer |
| experiencia | text |
| horario | text |
| codigo_reservacion | text |
| created_at | timestamptz (default now()) |

RLS habilitado — INSERT permitido para `anon` y `authenticated`.
