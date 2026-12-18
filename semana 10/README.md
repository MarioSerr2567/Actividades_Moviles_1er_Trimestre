# Lugares del Mundo

Proyecto de la semana 10 con Expo SDK 54, Expo Router, React Native Paper y JSON Server.

Desde ej_semana_10, abre dos terminales de PowerShell. Las dependencias ya están instaladas en este equipo. En una copia nueva usa primero `npm.cmd ci --legacy-peer-deps` con Node 22 o 24.

1. Ejecuta `npm.cmd run api` y comprueba http://localhost:3000/lugares.
2. Ejecuta `npm.cmd start`. Pulsa A para Android o escanea el QR con Expo Go compatible con SDK 54 en la misma red wifi.

La API permite modificar datos desde la red local sin autenticación. Úsala en una red privada y detén ambos procesos con Ctrl+C al terminar. Las fotos externas necesitan internet.

Si el móvil no detecta el servidor, crea .env.local con EXPO_PUBLIC_API_URL=http://192.168.1.20:3000 sustituyendo la IP por la del PC. Para el emulador Android usa http://10.0.2.2:3000. Reinicia Expo.

Pulsa + para crear un lugar. Toca una tarjeta para consultar, editar o borrar con confirmación. Desliza la lista hacia abajo para recargarla. La API guarda los cambios en datos.json del proyecto. Si lo sustituyes manualmente, reinicia la API.

Para comprobar los tipos usa `npm.cmd run check`.
