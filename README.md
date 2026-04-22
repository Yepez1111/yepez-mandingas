# 🌭 Yepez Mandingas

Plataforma de pedidos de mandingas a domicilio para San Antonio de Prado, Medellín.

## 📦 Lo que incluye este paquete (Semana 1 — parte 1)

- ✅ Proyecto Next.js 14 + TypeScript + Tailwind
- ✅ Configuración PWA (instalable como app)
- ✅ Schema completo de base de datos para Supabase
- ✅ Panel admin con login
- ✅ Dashboard con métricas del día
- ✅ Gestión completa de tiendas (crear, editar, eliminar)
- ⏳ Falta: gestión de productos, horarios, pedidos en vivo (siguiente entrega)

---

## 🚀 Paso a paso para arrancar

### 1. Instalar Node.js
Si no lo tienes, descárgalo de https://nodejs.org (versión 18 o superior).

### 2. Crear cuenta en Supabase
- Ve a https://supabase.com y regístrate (gratis)
- Crea un nuevo proyecto:
  - Nombre: `yepez-mandingas`
  - Contraseña de BD: guárdala bien
  - Región: `South America (São Paulo)` (la más cercana a Colombia)
- Espera 2 minutos mientras se crea el proyecto

### 3. Crear las tablas en Supabase
- En tu proyecto de Supabase, ve a **SQL Editor** (en el menú izquierdo)
- Click en **New query**
- Copia TODO el contenido del archivo `supabase/schema.sql`
- Pégalo y dale **Run**
- Deberías ver "Success. No rows returned"

### 4. Obtener las llaves de Supabase
- En Supabase, ve a **Settings → API** (menú izquierdo)
- Copia estos dos valores:
  - **Project URL** (algo como `https://abcdefgh.supabase.co`)
  - **anon public key** (una llave larga)

### 5. Configurar variables de entorno
- En la carpeta del proyecto, copia `.env.local.example` y renómbralo a `.env.local`
- Abre `.env.local` y pega tus valores:

```
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-llave-larga-aqui
NEXT_PUBLIC_ADMIN_PASSWORD=yepez2026
```

> **Importante:** cambia `yepez2026` por tu contraseña de admin preferida.

### 6. Instalar dependencias
Abre una terminal en la carpeta del proyecto y corre:

```bash
npm install
```

Esto descarga todos los paquetes necesarios (toma unos 2-3 minutos).

### 7. Arrancar el proyecto en modo desarrollo
```bash
npm run dev
```

Abre http://localhost:3000 en tu navegador.

### 8. Entrar al panel admin
- Ve a http://localhost:3000/admin
- Contraseña: la que pusiste en `.env.local` (por defecto `yepez2026`)
- Ya puedes crear tu primera tienda

---

## 🗂️ Estructura del proyecto

```
yepez-mandingas/
├── app/                    Páginas de la app
│   ├── admin/             Panel admin
│   │   ├── tiendas/      Gestión de mandingas ✅
│   │   ├── productos/    (siguiente entrega)
│   │   ├── horarios/     (siguiente entrega)
│   │   └── pedidos/      (siguiente entrega)
│   ├── tienda/[id]/      Vista pública de cada tienda (siguiente)
│   ├── page.tsx          Home con listado por cercanía (siguiente)
│   └── layout.tsx        Layout raíz con PWA
├── components/            Componentes reutilizables
├── lib/                   Utilidades
│   ├── supabase.ts       Cliente y tipos
│   └── helpers.ts        Helpers (pesos, distancia, WhatsApp)
├── public/
│   ├── manifest.json     Manifest PWA
│   ├── sw.js             Service worker
│   └── icons/            (aquí van los iconos 192 y 512)
└── supabase/
    └── schema.sql         Script para crear las tablas
```

---

## 📱 Iconos para PWA

Necesitas crear dos iconos cuadrados y ponerlos en `public/icons/`:

- `icon-192.png` — 192×192 píxeles
- `icon-512.png` — 512×512 píxeles

Pueden ser el logo de Yepez o un emoji 🌭 con fondo naranja. Herramientas gratis:
- https://favicon.io/favicon-generator
- https://realfavicongenerator.net

---

## 🎨 Personalizar colores

El color de marca Yepez es `#D85A30` (naranja). Para cambiarlo:

1. Edita `tailwind.config.ts` → `colors.yepez.500`
2. Edita `public/manifest.json` → `theme_color`
3. Edita `app/layout.tsx` → `viewport.themeColor`

---

## 🌐 Deploy a producción (cuando esté todo listo)

1. Sube el código a GitHub
2. Conecta a Vercel (https://vercel.com)
3. Agrega las variables de entorno en Vercel
4. Deploy automático

Tu app vivirá en algo como `https://yepez-mandingas.vercel.app`
Después puedes comprar un dominio propio tipo `mandingas.yepez.co`.

---

## 🔜 Próxima entrega (Semana 1 — parte 2)

En el siguiente mensaje diles a Claude: **"sigue con productos y horarios"** y va a construir:

- Página de productos (por tienda, con foto, precio, disponibilidad)
- Página de horarios (7 días con apertura/cierre)
- Página de pedidos en vivo
- Home pública con listado por cercanía
- Página de tienda individual con carrito y botón WhatsApp

---

## 🆘 Problemas comunes

**Error al instalar:** asegúrate de tener Node 18+. Corre `node --version`.

**Error al cargar la página:** revisa `.env.local` que tenga las llaves correctas de Supabase.

**No se ve el logo subido:** ve a Supabase → Storage → `fotos` y verifica que exista el bucket.

**No me deja entrar al admin:** la contraseña está en `.env.local` como `NEXT_PUBLIC_ADMIN_PASSWORD`. Reinicia el servidor (`Ctrl+C` y `npm run dev` de nuevo) después de cambiarla.

---

Hecho con 🌭 para Yepez — San Antonio de Prado, Medellín.
