# 🚀 Cliente Angular - Aplicación ToDo

## 📋 Descripción

Aplicación web de gestión de tareas (ToDo) desarrollada con **Angular 21** que consume una API REST creada con NestJS. Implementa autenticación JWT, gestión de usuarios y tareas con una interfaz moderna usando Angular Material.

## ✨ Características Implementadas

### ✅ Requerimientos Obligatorios
- ✅ **Framework**: Angular 21.1.0 con TypeScript
- ✅ **Protección de Rutas**: Guards (`authGuard`, `noAuthGuard`)
- ✅ **Componentes Reutilizables**: Arquitectura modular y componentes standalone
- ✅ **Consumo de API**: Cliente HTTP completo para backend NestJS

### 🌟 Características Extra (Puntos Adicionales)
- ✅ **Angular Material**: UI completa con Material Design
- ✅ **Lazy Loading**: Carga diferida de módulos (`auth`, `tasks`)
- ✅ **Signals y RxJS**: Estado reactivo con Signals + operadores RxJS (switchMap, tap, catchError)
- ✅ **Interceptores HTTP**: 
  - `authInterceptor`: Adjunta token JWT automáticamente
  - `errorInterceptor`: Manejo global de errores HTTP

### 🎯 Funcionalidades Principales

#### Autenticación
- ✅ Registro de usuarios con validación de contraseña fuerte
- ✅ Login con credenciales
- ✅ Persistencia de sesión (localStorage)
- ✅ Logout con limpieza de token
- ✅ Decodificación de JWT en el cliente
- ✅ Redirección automática según estado de auth

#### Gestión de Tareas
- ✅ Listar tareas del usuario autenticado
- ✅ Crear nueva tarea
- ✅ Editar tarea existente
- ✅ Eliminar tarea con confirmación
- ✅ Marcar como completada/pendiente
- ✅ Filtros por:
  - Búsqueda de texto (nombre/descripción)
  - Estado (todas/completadas/pendientes)
  - Prioridad (todas/alta/media/baja)

## 🏗️ Arquitectura

```
src/
├── app/
│   ├── core/                          # Servicios singleton y configuración global
│   │   ├── guards/                    # authGuard, noAuthGuard
│   │   ├── interceptors/              # authInterceptor, errorInterceptor
│   │   ├── models/                    # Interfaces TypeScript (User, Task, Auth)
│   │   └── services/                  # BaseApiService, StorageService, NotificationService
│   │
│   ├── features/                      # Módulos por funcionalidad (Lazy Loaded)
│   │   ├── auth/                      # Autenticación (login, register)
│   │   │   ├── pages/
│   │   │   ├── services/              # AuthService, AuthApiService
│   │   │   └── auth.routes.ts
│   │   │
│   │   └── tasks/                     # Gestión de tareas
│   │       ├── pages/                 # TaskListComponent
│   │       ├── components/            # TaskFormDialogComponent
│   │       ├── services/              # TaskApiService
│   │       └── tasks.routes.ts
│   │
│   ├── app.config.ts                  # Configuración de providers
│   └── app.routes.ts                  # Rutas principales
│
└── environments/
    ├── environment.ts                  # Dev (localhost:3000)
    └── environment.prod.ts             # Producción
```

## 🔧 Tecnologías Utilizadas

- **Angular**          : 21.1.0 (Standalone Components)
- **Angular Material** : 21.1.1
- **RxJS**             : 7.8.0
- **TypeScript**       : 5.9.2
- **HttpClient**       : Para comunicación con API REST

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js >= 18.x
- pnpm >= 9.x (o npm)
- API Backend NestJS ejecutándose en `http://localhost:3000`

### 1. Instalar Dependencias

```bash
# Opción 1: con pnpm (recomendado)
pnpm install

# Opción 2: con npm
npm install
```

### 2. Configurar Variables de Entorno

El archivo `src/environments/environment.ts` ya está configurado para desarrollo:

```typescript
export const environment = {
  production      : false,
  apiUrl          : 'http://localhost:3000',
  tokenKey        : 'auth_token',
  tokenExpiration : 24 * 60 * 60 * 1000,
};
```

Para producción, edita `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production      : true,
  apiUrl          : 'https://tu-api-produccion.com',
  tokenKey        : 'auth_token',
  tokenExpiration : 24 * 60 * 60 * 1000,
};
```

### 3. Ejecutar el Proyecto

```bash
# Modo desarrollo (http://localhost:4200)
npm run start
# o
pnpm start

# Build de producción
npm run build
# o
pnpm build
```

## 🌐 Endpoints de la API

La aplicación consume los siguientes endpoints del backend:

### Autenticación (`/users`)
- `POST /users/registry` : Registrar nuevo usuario
- `POST /users/login`    : Iniciar sesión

### Tareas (`/tasks`)
- `GET /tasks/todo/list`         : Obtener tareas del usuario
- `GET /tasks/todo/list/:id`     : Obtener tarea específica
- `POST /tasks/todo/create`      : Crear nueva tarea
- `PATCH /tasks/todo/update/:id` : Actualizar tarea
- `DELETE /tasks/todo/list/:id`  : Eliminar tarea

## 🎨 Diseño y UX

### Temas de Angular Material
- Tema principal: **Azure Blue**
- Componentes utilizados:
  - MatToolbar (Navbar)
  - MatCard (Task cards)
  - MatButton, MatIconButton
  - MatFormField, MatInput
  - MatDialog (Modals)
  - MatSnackBar (Notifications)
  - MatSelect, MatChips
  - MatMenu, MatIcon

### Paleta de Colores (Notificaciones)
- 🟢 **Success** : Verde (#4caf50)
- 🔴 **Error**   : Rojo (#f44336)
- 🟠 **Warning** : Naranja (#ff9800)
- 🔵 **Info**    : Azul (#2196f3)

## 📱 Responsive Design

La aplicación es completamente responsive y se adapta a:
- 📱 Móviles (< 768px)
- 💻 Tablets (768px - 1024px)
- 🖥️ Escritorio (> 1024px)

## 🔒 Seguridad

### Guards
- **authGuard**   : Protege rutas privadas (`/tasks`)
- **noAuthGuard** : Redirige si ya está autenticado (`/auth/*`)

### Interceptores
- **authInterceptor**  : Adjunta `Authorization: Bearer <token>` en cada request
- **errorInterceptor** : Manejo centralizado de errores : 
  - 401 → Logout automático
  - 403 → Sin permisos
  - 404 → Recurso no encontrado
  - 409 → Conflicto (email duplicado)
  - 500 → Error del servidor

### Validaciones
- Contraseñas: Mínimo 6 caracteres, mayúscula, minúscula, número y carácter especial
- Emails: Validación RFC 5322
- Campos de texto: Longitud mínima/máxima según schema del backend

## 🧪 Testing

```bash
# Ejecutar tests unitarios (Vitest)
npm run test
# o
pnpm test
```

## 📄 Estructura de Código

### Patrones Implementados
- ✅ **Service Pattern**       : Separación de lógica de negocio
- ✅ **Repository Pattern**    : Servicios API como repositorios
- ✅ **Observer Pattern**      : RxJS para programación reactiva
- ✅ **Singleton Pattern**     : Services con `providedIn: 'root'`
- ✅ **Smart/Dumb Components** : Separación de lógica y presentación

### Buenas Prácticas
- ✅ Standalone Components (Angular 21+)
- ✅ Signals para estado local
- ✅ RxJS para operaciones asíncronas
- ✅ TypeScript strict mode
- ✅ Path aliases (`@core`, `@features`, etc.)
- ✅ Barrel exports (`index.ts`)
- ✅ Comentarios JSDoc
- ✅ OnPush Change Detection Strategy (donde aplique)
- ✅ TrackBy en `*ngFor`

## 🚀 Deploy

### Producción

```bash
# Build optimizado
npm run build

# Los archivos estarán en dist/client-angular/
```

### Variables de Entorno de Producción
Antes del deploy, actualiza `src/environments/environment.prod.ts`:

```typescript
apiUrl: 'https://tu-dominio-api.com'  // URL de tu API en producción
```

## 📖 Documentación Adicional

- [Angular Docs](https://angular.dev)
- [Angular Material](https://material.angular.io)
- [RxJS](https://rxjs.dev)
- [TypeScript](https://www.typescriptlang.org)

## 👤 Autor

Desarrollado por **Arturo Espinosa Guadarama** como parte de una prueba técnica para Bambu Techservices.

## 📝 Notas Técnicas

### Diferencias con Angular < 18
Este proyecto usa **Standalone Components** (sin NgModules):
- No hay `app.module.ts`
- Imports directos en cada componente
- Mejor tree-shaking y bundle size reducido

### Signals vs RxJS
- **Signals**: Estado local de componentes (más simple)
- **RxJS**: Operaciones HTTP y flujos complejos

### SSR (Server-Side Rendering)
El proyecto está configurado con SSR básico, pero puede deshabilitarse si no es necesario.

---

**¿Listo para comenzar?** 🎉

```bash
pnpm install
pnpm start
```

Luego abre [http://localhost:4200](http://localhost:4200) en tu navegador.
