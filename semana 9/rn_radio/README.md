# Radios del Mundo

Proyecto de la semana 9 con Expo SDK 54, TypeScript y React Native Paper.

## Arranque

Abre una terminal en rn_radio. Si has descomprimido el ZIP, instala las dependencias con `npm ci`. Ejecuta `npm start` y abre el proyecto en un cliente compatible con Expo SDK 54. Para un emulador Android configurado puedes usar `npm run android`.

## Prueba manual

1. Con conexión a Internet, busca «40 principales» con la lupa o la tecla de búsqueda.
2. Prueba «radio» y desplázate al final para cargar más grupos de diez emisoras.
3. Pulsa una tarjeta y comprueba el logotipo, la bandera y el país. Toca fuera para cerrar.
4. Activa el tema oscuro, cierra la aplicación y vuelve a abrirla para comprobar la preferencia.

La reproducción y el control de volumen de los ejercicios 11 y 12 están desactivados por petición del usuario. La ficha muestra los controles sin iniciar conexiones de audio.

## Verificación

Ejecuta `npm run check` para comprobar los tipos y `npx expo export --platform android` para generar el paquete de JavaScript y recursos de Android.
