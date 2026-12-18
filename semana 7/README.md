# Mis notas · Semana 7

Aplicación de Expo SDK 54 con React Native Paper y TypeScript. Los dos cursos proceden de data/asignaturas.json.

## Ejecución

Desde la carpeta del proyecto, ejecuta `npm start` y abre la aplicación con un cliente compatible con Expo SDK 54. Si partes del ZIP, instala antes las dependencias con `npm ci`. Con un emulador Android configurado puedes ejecutar `npm run android`.

## Prueba de la aplicación

1. Introduce el nombre y los apellidos. Selecciona 1º DAM.
2. Sube Programación a 5 y comprueba que la media de cinco asignaturas es 1.
3. Pulsa la papelera de Entornos. La media pasa a 1,25.
4. Abre el botón flotante y añade una asignatura. Comienza en 0 y la media vuelve a 1.
5. Pulsa Borrar notas para restaurar el listado original. Cambia a 2º DAM y comprueba las cinco asignaturas del segundo curso.

Las notas se conservan en el estado de React durante la sesión. Cambiar de curso o borrar las notas recupera la lista original del curso con las notas a cero.

Para comprobar los tipos ejecuta `npm run check`.
