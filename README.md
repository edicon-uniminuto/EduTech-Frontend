# EduTech - Frontend Portal Académico (Angular 21)

Este es el frontend de la plataforma educativa **EduTech**, una solución web moderna y fluida diseñada para conectar a docentes y estudiantes en un entorno centralizado de gestión académica. Este proyecto ha sido migrado desde React hacia **Angular 21** adoptando los estándares de diseño más vanguardistas y eficientes del framework.

La aplicación es completamente responsiva y cuenta con un diseño estético de alta gama (glassmorphism, animaciones fluidas y micro-interacciones) desarrollado en **Tailwind CSS v4** y **Vanilla CSS**.

---

## Características Clave

* **Arquitectura Standalone**: Desarrollo moderno sin NgModules, utilizando componentes, directivas y tuberías standalone de acoplamiento débil.
* **Angular Signals**: Gestión del estado reactivo global e in-memory (autenticación, tareas de clases, mensajería instantánea y notificaciones) mediante `signal` y `computed` de Angular para una reactividad de alto rendimiento.
* **Guía de Estilo 2025 de Angular**: Organización de archivos compacta y simplificada (e.g., utilizando `app.ts` en lugar del clásico `app.component.ts`), disminuyendo el boilerplate del código.
* **Modo de Resiliencia Local (Mock Fallback)**: Los servicios HTTP de Angular cuentan con un sistema de recuperación inteligente. Si el backend en Spring Boot no está disponible o falla en la conexión, la aplicación entra automáticamente en **Modo Simulado**, manteniendo toda la interfaz interactiva y pre-cargada con datos de demostración locales.
* **Circular Progress CSS-Only**: Implementación de gráficos de progreso de SVG/CSS nativo interactivos y fluidos para reflejar el avance académico de los estudiantes, evitando cargar paquetes de gráficos pesados como Recharts.

---

## Tecnologías y Librerías Utilizadas

- **Angular 21**: Framework SPA principal de Google.
- **Tailwind CSS v4**: Motor CSS de alta velocidad para estilos elegantes basados en tokens de diseño.
- **TypeScript**: Tipado estático para asegurar robustez en el código.
- **RxJS**: Gestión reactiva para flujos de datos asíncronos y peticiones HTTP a la API.
- **Google Fonts**: Tipografías corporativas **Poppins** (títulos) e **Inter** (cuerpo de texto).

---

## Estructura de Directorios del Frontend

```
frontend/
├── angular.json            # Configuración de compilación de Angular CLI
├── package.json            # Scripts de npm y lista de dependencias
├── tsconfig.json           # Configuración del compilador de TypeScript
├── src/
│   ├── index.html          # HTML principal con importación de Google Fonts
│   ├── main.ts             # Punto de entrada de la aplicación (inicia el bootstrap)
│   ├── styles.css          # Estilos globales y directivas de Tailwind CSS v4
│   └── app/
│       ├── app.config.ts   # Proveedores globales (Router, HttpClient, etc.)
│       ├── app.routes.ts   # Definición completa del enrutamiento de la app
│       ├── app.html        # Plantilla raíz (contiene solo el <router-outlet>)
│       ├── app.ts          # Componente raíz de la aplicación (Estilo 2025)
│       ├── models/
│       │   └── types.ts    # Modelos e interfaces comunes de TypeScript
│       ├── services/
│       │   ├── auth.service.ts         # Servicio de Sesión (Estudiante/Docente)
│       │   ├── task.service.ts         # CRUD de Tareas e Entregas académicas
│       │   ├── message.service.ts      # Canales de Chats e Historiales
│       │   └── notification.service.ts # Centro de Alertas y Notificaciones
│       ├── components/
│       │   ├── layout/
│       │   │   ├── student-sidebar.ts  # Menú de navegación del Estudiante
│       │   │   ├── teacher-sidebar.ts  # Menú de navegación del Docente
│       │   │   └── top-bar.ts          # Barra superior con estatus de conexión API
│       │   └── ui/
│       │       └── confirmation-modal.ts # Modal reutilizable de alertas y éxitos
│       └── pages/
│           ├── splash-page.ts          # Landing page informativa
│           ├── role-selection-page.ts  # Selector de rol inicial
│           ├── login-page.ts           # Formulario de Acceso reactivo
│           ├── register-page.ts        # Formulario de Registro de usuarios
│           ├── forgot-password-page.ts # Recuperación simulada de credenciales
│           ├── student/                # Vistas para el rol de Estudiante
│           │   ├── student-dashboard.ts
│           │   ├── student-tasks.ts
│           │   ├── student-task-detail.ts
│           │   ├── student-submit-task.ts
│           │   ├── student-submissions.ts
│           │   ├── student-feedback.ts
│           │   ├── student-messages.ts
│           │   ├── student-notifications.ts
│           │   └── student-profile.ts
│           └── teacher/                # Vistas para el rol de Docente
│               ├── teacher-dashboard.ts
│               ├── teacher-create-task.ts
│               ├── teacher-activities.ts
│               ├── teacher-submissions.ts
│               ├── teacher-evaluate.ts
│               ├── teacher-messages.ts
│               ├── teacher-notifications.ts
│               └── teacher-profile.ts
```

---

## Instrucciones de Instalación y Ejecución

### 1. Requisitos Previos
Asegúrate de tener instalado en tu máquina:
- **Node.js** (versión 18.x o superior recomendada)
- **npm** (gestor de paquetes de Node)

### 2. Clonación e Instalación
Ubícate en la terminal dentro de la carpeta del frontend e instala las dependencias necesarias:
```bash
cd frontend
npm install
```

### 3. Iniciar Servidor de Desarrollo
Corre el servidor local de Angular:
```bash
npm run dev
```
*(También puedes usar `npx ng serve`)*

Una vez iniciado, abre tu navegador en:
[http://localhost:4200](http://localhost:4200)

### 4. Compilación para Producción
Para generar el bundle optimizado listo para subir a un hosting de producción (Netlify, Vercel, etc.):
```bash
npm run build
```
Los archivos de distribución se generarán en la carpeta `dist/frontend/`.

---

## Conexión al Backend y Resiliencia
El frontend de Angular está configurado para consumir los servicios del backend en **Spring Boot** en la URL `http://localhost:8080/api`. 

1. **Estado Conectado**: Si el backend de Spring Boot está activo, en la esquina superior derecha verás un badge verde indicando `Conectado a Spring Boot`. Todas las operaciones CRUD persistirán directamente en la base de datos H2 en tiempo real.
2. **Estado Desconectado**: Si el backend está apagado o falla, se reflejará un badge naranja indicando `Usando Datos Locales`. La aplicación continuará siendo totalmente funcional en memoria para que el usuario pueda evaluarla sin interrupciones.

---

## Vistas del Sistema

### Flujo del Estudiante
- **Inicio/Dashboard**: Métricas clave, barra de progreso circular general, progreso detallado de materias, calendario de eventos y notificaciones cortas.
- **Mis Tareas**: Filtros avanzados de tareas por estado ('Pendientes', 'Entregadas', 'Calificadas', 'Vencidas') y motor de búsqueda.
- **Detalle de Tarea & Entrega**: Vista de instrucciones y archivos adjuntos del docente. Formulario de envío con arrastre de archivos ZIP/PDF y comentarios adjuntos.
- **Chats & Perfil**: Mensajería directa con docentes y actualización interactiva de perfil.

### Flujo del Docente
- **Inicio/Dashboard**: Gestión de métricas escolares, tarjetas de asignaturas activas y bandeja de entregas pendientes de calificar.
- **Creación de Tareas**: Formulario completo para publicar tareas con fecha límite y documentos guía en PDF.
- **Evaluar y Calificar**: Vista del archivo enviado por el alumno con panel interactivo para asignar notas de 0 a 100 y redactar retroalimentación con confirmación animada.
- **Chats & Notificaciones**: Respuestas a consultas de los estudiantes en tiempo real.
