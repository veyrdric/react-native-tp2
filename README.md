# Trabajo Práctico N° 2 - Nyx

Aplicación fullstack para gestionar una lista de animes, desarrollada con React en el frontend y Node.js en el backend.

## Estructura del Proyecto
- `/backend`: API REST en Node.js + Express.
- `/frontend`: Interfaz de usuario en React.js.

## Requisitos Previos
- Node.js (v16 o superior recomendado)

## Instrucciones de Ejecución

### 1. Iniciar el Backend
Desde la carpeta raíz del proyecto, abre una terminal y ejecuta:
```bash
cd backend
npm install
npm run dev
```
El servidor backend estará corriendo en `http://localhost:3000`.

### 2. Iniciar el Frontend
Abre otra terminal desde la carpeta raíz del proyecto y ejecuta:
```bash
cd frontend
npm install
npm run dev
```
El servidor frontend estará disponible en `http://localhost:5173`.

## Funcionalidades
- **Gestión de Animes:** Permite agregar animes a tu lista con estado (viendo, pendiente, terminado) y calificación.
- **Calificaciones:** Sistema de calificación de 1 a 10 estrellas.
- **Perfil de Usuario:** Sección dedicada que muestra estadísticas y un fondo dinámico con la imagen del anime mejor calificado.
- **Búsqueda:** Filtra rápidamente tu lista de animes.

## Trabajo Práctico N° 3
En este TP se refactorizó la aplicación para incorporar manejo de **Estado Global**:
- **Contexto (Context API)**: Se creó `AnimeContext.jsx` exportando un `Provider` que envuelve toda la aplicación, permitiendo que cualquier componente consuma el estado usando `useContext`.
- **Reducer (useReducer)**: El estado de los animes se gestiona mediante una función reductora centralizada en el Context, que atiende las acciones:
  - `ADD_ANIME`: Para agregar elemento.
  - `UPDATE_ANIME`: Para editar elemento (rating, estado, etc).
  - `DELETE_ANIME`: Para eliminar elemento.
  - `SET_ANIMES`, `SET_LOADING`, `SET_ERROR`, `CLEAR_STATE`: Para sincronizar datos con el servidor y limpiar estado entre usuarios.

## Decisiones de Desarrollo
- Se construyó el Contexto separando la lógica de peticiones al backend para tener funciones como `addOrUpdateAnime` y `deleteAnime` disponibles globalmente.
- Se agregó Auth temporal y lógica Multi-usuario al backend.
- Interfaz modular con componentes dedicados para Listas, Formularios, Ítems y Perfil.

## Trabajo Práctico N° 4
Se tomó como base el TP N°3 y se aplicaron técnicas de memorización para optimizar el rendimiento y evitar re-renderizados innecesarios en la aplicación:
- **`React.memo`**: Se aplicó en componentes funcionales como tarjetas de animes o elementos de listas para memorizar el componente y evitar que se vuelva a renderizar si sus `props` no han cambiado.
- **`useMemo`**: Se utilizó para memorizar valores calculados o datos derivados por ejemplo, resultados de filtrado en listas de animes, cálculos de estadísticas del usuario o el anime mejor calificado. De esta manera, las operaciones costosas solo se recalculan cuando sus dependencias cambian.
- **`useCallback`**: Se implementó para memorizar funciones manejadoras de eventos como agregar, editar o eliminar animes, y funciones de filtrado que se pasan como `props` a componentes hijos. Al mantener la misma referencia de la función entre renderizados, se maximiza la efectividad de `React.memo` en los componentes hijos.
