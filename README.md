# Mi lista de tareas

Aplicación en JavaScript y Vite para crear, completar, reactivar, filtrar y eliminar tareas. Las tareas se guardan en el navegador y se recuperan al recargar la página.

## Ejecutar

Con Node.js 22.12 o posterior y npm instalados:

```sh
npm ci
npm run dev
```

`npm test` ejecuta las pruebas de regresión. `npm run build` genera la versión de producción en `dist/`.

## Decisiones de diseño

| Principio | Aplicación en este proyecto |
| --- | --- |
| SRP | La lista gestiona cambios de estado, el repositorio serializa datos y la vista representa tareas y recibe eventos. |
| OCP | Cada filtro es un predicado. Un nuevo filtro se registra junto a los existentes y se añade su botón, sin modificar el algoritmo que dibuja la lista. |
| LSP | La misma prueba de comportamiento se ejecuta con dos repositorios intercambiables: uno en memoria y otro que serializa con el adaptador de almacenamiento. |
| ISP | La lista solo requiere las operaciones `load` y `save`. La vista recibe las acciones de usuario y nunca necesita acceder a la persistencia. |
| DIP | `main.js` conecta las dependencias. La lógica de tareas recibe el repositorio y funciona sin conocer `window` ni `localStorage`. |

El código original repetía las llamadas para guardar, redibujar y recalcular estadísticas después de cada cambio. Ahora el estado se actualiza tras guardar correctamente y la interfaz se refresca desde un único punto. La clave de almacenamiento sigue siendo `tasks`, compatible con los datos anteriores. El texto de las tareas se muestra con `textContent`.
