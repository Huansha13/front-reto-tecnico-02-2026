# Sistema Universidad - Frontend Angular

Frontend desarrollado con Angular 19 y Tailwind CSS para el sistema de gestión universitaria.

## 🚀 Características

- ✅ Gestión de estudiantes (CRUD completo)
- ✅ Registro de asistencia
- ✅ Interfaz moderna con Tailwind CSS
- ✅ Paginación de resultados
- ✅ Validación de formularios
- ✅ Edición inline de estudiantes

## 📋 Requisitos

- Node.js 18+
- npm 9+

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
ng serve

# La aplicación estará disponible en http://localhost:4200
```

## 🌐 Backend

El backend está desplegado en: **https://uni-backend.huansha.win/**

## 📦 Estructura del Proyecto

```
src/app/
├── models/              # Interfaces TypeScript
│   ├── estudiante.model.ts
│   └── asistencia.model.ts
├── services/            # Servicios HTTP
│   ├── estudiante.service.ts
│   └── asistencia.service.ts
├── components/          # Componentes Angular
│   ├── estudiante-list/
│   ├── estudiante-form/
│   └── asistencia-form/
└── app.routes.ts        # Configuración de rutas
```

## 🎨 Tecnologías

- **Angular 19** - Framework principal
- **Tailwind CSS** - Estilos y diseño
- **RxJS** - Programación reactiva
- **TypeScript** - Lenguaje de programación

## 📱 Funcionalidades

### Estudiantes
- Listar estudiantes con paginación
- Crear nuevo estudiante
- Editar estudiante (inline)
- Eliminar estudiante

### Asistencia
- Registrar asistencia por estudiante
- Estados: ASISTIO, TARDANZA, FALTA

## 🔧 Comandos Útiles

```bash
# Desarrollo
ng serve

# Build producción
ng build

# Tests
ng test

# Linting
ng lint
```

## 📝 Notas

- El backend usa paginación con índice base 0
- Los DELETE son lógicos (no eliminan físicamente)
- Las fechas de asistencia se generan automáticamente en el backend
