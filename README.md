# SameVibe - Plataforma de Micro-blogging

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)

SameVibe es una aplicación web moderna diseñada para compartir historias, anécdotas y conectar con otros usuarios a través de experiencias compartidas. Construida con las últimas tecnologías del ecosistema JavaScript, ofrece una experiencia de usuario fluida, minimalista y visualmente atractiva.

![Home Screenshot](screenshots/home.png)

## 🚀 Características Principales

- **🛡️ Autenticación de Usuarios**: Sistema completo de registro e inicio de sesión con encriptación de contraseñas mediante `bcryptjs`.
- **✍️ Gestión de Historias**: Los usuarios pueden crear, leer y explorar historias publicadas por la comunidad.
- **🔐 Gestión de Sesiones**: Control de sesiones mediante cookies seguras e invalidación automática de sesiones antiguas al iniciar una nueva en un dispositivo diferente.
- **✨ Interfaz Moderna**:
  - Landing page dinámica con efectos de desenfoque progresivo y patrones de puntos.
  - Componente `Marquee` para mostrar historias destacadas.
  - Diseño responsivo y adaptable a modo oscuro/claro (Glassmorphism).
- **🛤️ Rutas Protegidas**: Middleware personalizado para gestionar el acceso a áreas privadas de la aplicación.
- **👤 Perfil de Usuario**: Acceso rápido a la información del usuario desde una barra lateral persistente.

## 🛠️ Stack Tecnológico

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Biblioteca UI**: [React 19](https://react.dev/)
- **Estilos**: [Tailwind CSS 4](https://tailwindcss.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Base de Datos**: PostgreSQL
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Componentes UI**: [Radix UI](https://www.radix-ui.com/) y componentes personalizados.
- **Seguridad**: `bcryptjs` para hashing y `crypto` para tokens de sesión.

## 📁 Estructura del Proyecto

```text
├── app/                  # Rutas y páginas de Next.js (App Router)
│   ├── api/              # Endpoints de la API (Auth, Posts, etc.)
│   ├── (auth)/           # Rutas de login y registro
│   ├── posts/            # Gestión de posts e historias
│   └── layout.tsx        # Layout principal de la aplicación
├── components/           # Componentes de React reutilizables
│   ├── ui/               # Componentes base (Shadcn/UI)
│   ├── magicui/          # Componentes de efectos visuales (Marquee, DotPattern)
│   └── ...               # Otros componentes (Navigation, ProfileAside)
├── lib/                  # Utilidades y configuración de clientes (Prisma)
├── prisma/               # Esquema de la base de datos y migraciones
├── public/               # Activos estáticos
├── src/generated/client  # Cliente de Prisma generado (directorio personalizado)
└── middleware.ts         # Lógica de protección de rutas
```

## ⚙️ Configuración e Instalación

### Pre-requisitos

- Node.js (versión 18 o superior)
- Una instancia de PostgreSQL

### Pasos

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/jupaorba/same-vibe
   cd nextjs-prisma
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Variables de Entorno**
   Crea un archivo `.env` en la raíz del proyecto y añade las siguientes variables:

   ```env
   DATABASE_URL="postgresql://USUARIO:PASSWORD@HOST:PUERTO/DATABASE?schema=public"
   ```

4. **Configurar la Base de Datos**
   Genera el cliente de Prisma y aplica las migraciones:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

## 📜 Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo.
- `npm run build`: Crea la versión de producción de la aplicación.
- `npm run start`: Inicia la aplicación compilada.
- `npm run lint`: Ejecuta el linter para encontrar y corregir problemas de código.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes alguna idea o mejora, no dudes en abrir un Issue o enviar un Pull Request.

---

Creado con ❤️ por jupaorba - 2025
