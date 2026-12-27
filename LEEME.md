# Sistema de Gestión de Personal (SUTRAN) · Web y app Android

Estructura mínima: la misma interfaz se publica como **página web** (GitHub Pages) y como **app Android** (Capacitor). Los datos vienen de un **Apps Script publicado como aplicación web**.

| Dónde | Dirección |
|---|---|
| Web | `https://joelnavarro133-png.github.io/sistema-de-gestion-de-personal-sutran/` |
| APK (última versión) | `https://github.com/joelnavarro133-png/sistema-de-gestion-de-personal-sutran/releases/latest/download/GestionPersonal.apk` |

```
web/                 ← la página (index.html, js/). Es la misma que abre la app.
  js/config.js       ← ÚNICA configuración: la URL /exec del Apps Script
  js/api.js          ← llamarApi('funcion', [args]) → POST al Apps Script
  offline.html       ← pantalla «Sin conexión» de la app
scripts/             ← preparan la web y la app en cada publicación (no se tocan)
recursos-android/    ← ícono y fondo de inicio de la app
capacitor.config.json← nombre e identificador de la app Android
.github/workflows/publicar.yml ← publica la web y compila el APK en cada cambio
```

La carpeta `android/` **no** se guarda: GitHub Actions la genera en cada compilación.

La página web **redirige** a la URL `/exec` del Apps Script (no la incrusta en un iframe, porque Google lo bloquea: «script.google.com ha rechazado la conexión»). En la app Android, `capacitor.config.json` permite navegar a `script.google.com` dentro de la misma app.

La app Android abre la web publicada, así que **cada cambio en `web/` actualiza la web y la app a la vez**, sin reinstalar. Solo hace falta un APK nuevo si cambia algo de Android (nombre, ícono, permisos).

## Pasos pendientes (una sola vez)

1. **GitHub Pages.** Pages gratis requiere que el repositorio sea **público** (en privado necesita GitHub Pro).
   *Settings → General → Danger Zone → Change visibility → Public*. Luego *Settings → Pages → Source: GitHub Actions*.
   No subas aquí el `.gs` con datos sensibles ni claves: todo lo de `web/` será visible.
2. **Llave de firma del APK.** Créala una vez en tu PC (necesita Java; `keytool` viene con él), con una contraseña tuya:
   ```
   keytool -genkeypair -storetype pkcs12 -keystore gestionpersonal.p12 -alias gestionpersonal -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Gestion de Personal, C=PE"
   ```
   Convierte el archivo a texto: en Windows `certutil -encode gestionpersonal.p12 llave.txt` (borra las líneas BEGIN/END), en Linux/Mac `base64 -w0 gestionpersonal.p12 > llave.txt`.
   Luego *Settings → Secrets and variables → Actions → New repository secret*:

   | Nombre | Valor |
   |---|---|
   | `APP_LLAVE_BASE64` | el texto de `llave.txt` |
   | `APP_LLAVE_CLAVE` | la contraseña que elegiste |

   Sin estos secretos, o con una llave distinta de la original, la compilación se detiene y no publica el APK. Guarda `gestionpersonal.p12` y su contraseña fuera de GitHub: **si se pierde, los teléfonos no aceptarán actualizaciones**.
3. **Apps Script.** Implementar → Nueva implementación → Aplicación web, «Ejecutar como: Yo» y «Acceso: Cualquier usuario». Pega la URL `/exec` en `web/js/config.js`. El Apps Script necesita una función `doPost(e)` que lea `{ accion, args }` y responda JSON.
4. **Primera publicación.** *Actions → Publicar web y app Android → Run workflow* (5–8 min).

## Instalar la app en Android
Abre el enlace del APK en el teléfono, descárgalo y acepta «instalar apps desconocidas» solo para ese archivo.

En los teléfonos institucionales la instala el área que administra Seqrite EMM. **No cambies** `appId` en `capacitor.config.json` ni la llave de firma: Android lo trataría como otra app.
