# Dashboard Académico — Vue 3 + Vite

Aplicación web front-end desarrollada para el examen final de **Desarrollo de Aplicaciones Web y Sistemas Operativos** (Universidad Francisco de Paula Santander Ocaña).

## Descripción funcional

El proyecto implementa un **Dashboard Académico** interactivo que consume de forma asíncrona un conjunto de datos académicos en formato JSON (`public/data/estudiantes.json`) y presenta indicadores clave y registros estudiantiles de manera reactiva.

### Funcionalidades principales
- **Tarjetas de indicadores (KPIs) reactivas:** muestran total de estudiantes visibles, promedio general, asistencia media, tasa de aprobación y cantidad de estudiantes en riesgo académico; se recalculan automáticamente al aplicar filtros.
- **Búsqueda y filtros combinados:** búsqueda por nombre, código, asignatura o programa, además de selectores por programa académico, semestre y estado (`Aprobado` / `En riesgo`).
- **Tabla interactiva y ordenamiento:** permite ordenar ascendente o descendentemente por estudiante, semestre, promedio y asistencia.
- **Vista de detalle (Modal):** al hacer clic en cualquier fila se despliega la ficha completa del estudiante.
- **Manejo completo de estados de interfaz:**
  - **Cargando (`loading`):** indicador visual animado mientras se resuelve la petición asíncrona.
  - **Error (`error`):** alerta clara con botón de reintento (incluye botón *Simular error* para pruebas rápidas).
  - **Sin datos (`empty`):** mensaje informativo con botón para restablecer filtros cuando no hay coincidencias.
  - **Datos cargados:** renderizado completo de tarjetas y tabla.
- **Diseño responsive y HTML semántico:** adaptable a dispositivos móviles, tabletas y escritorio usando `<header>`, `<main>`, `<section>`, `<article>`, `<table>` y `<footer>`.

## Tecnologías utilizadas
- **Vue 3** (Composition API y `<script setup>`)
- **Vite** (entorno de desarrollo y empaquetado)
- **JavaScript ES6+** (`async/await`, `fetch`, `Promise`)
- **HTML5 semántico y CSS3** (CSS Grid, Flexbox y variables CSS)
- **JSON** como modelo de datos

## Estructura del proyecto

```text
dashboard-academico/
├── public/
│   └── data/
│       └── estudiantes.json        # Fuente de datos JSON consumida vía fetch
├── src/
│   ├── assets/
│   │   └── main.css                # Estilos globales y responsive
│   ├── components/
│   │   ├── FilterBar.vue           # Barra de búsqueda, selectores y acciones
│   │   ├── KpiCard.vue             # Tarjeta reutilizable de indicadores
│   │   ├── StatusState.vue         # Manejo visual de estados loading/error/empty
│   │   ├── StudentModal.vue        # Modal con ficha detallada del estudiante
│   │   └── StudentTable.vue        # Tabla semántica ordenable y responsive
│   ├── services/
│   │   └── academicoService.js     # Capa de consumo asíncrono con fetch y async/await
│   ├── views/
│   │   └── DashboardView.vue       # Vista principal, ciclo de vida y reactividad
│   ├── App.vue                     # Componente raíz
│   └── main.js                     # Punto de entrada de la aplicación
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Instalación y ejecución local

### Requisitos previos
- **Node.js** (versión LTS 18 o superior)
- **npm** (incluido con Node.js)

### Pasos
1. Clonar o descomprimir el repositorio:
   ```bash
   git clone <URL-DE-TU-REPOSITORIO>
   cd dashboard-academico
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección que indique la terminal (por defecto `http://localhost:5173`).

### Compilación para producción
```bash
npm run build
```

## Despliegue y repositorio
- **Repositorio Git:** `[Pegar aquí el enlace de GitHub]`
- **Enlace de despliegue:** `[Pegar aquí la URL de Vercel o Netlify]`

## Autores
- Juan David Rodríguez Cristo 0192747
- Taliana Trigos Bayona 0192768
