// La carpeta android/ se genera en cada compilación (npx cap add android), así el repositorio
// solo guarda la web y la configuración. Este script le añade a android/app/build.gradle:
//  - el número de versión (GITHUB_RUN_NUMBER), para que Android acepte cada actualización;
//  - la firma con la llave guardada en los secretos de GitHub (APP_LLAVE_RUTA / APP_LLAVE_CLAVE).
import { readFileSync, writeFileSync } from 'node:fs';

const archivo = new URL('../android/app/build.gradle', import.meta.url);
let gradle = readFileSync(archivo, 'utf8');
const marca = '// --- ajustes del sistema ---';
if (gradle.includes(marca)) process.exit(0);

gradle += `
${marca}
def numeroCompilacion = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInteger()
def rutaLlave = System.getenv("APP_LLAVE_RUTA")
android {
    defaultConfig {
        versionCode numeroCompilacion
        versionName "1.0." + numeroCompilacion
    }
    signingConfigs {
        release {
            if (rutaLlave) {
                storeFile file(rutaLlave)
                storeType "pkcs12"
                storePassword System.getenv("APP_LLAVE_CLAVE")
                keyAlias System.getenv("APP_LLAVE_ALIAS") ?: "gestionpersonal"
                keyPassword System.getenv("APP_LLAVE_CLAVE")
            }
        }
    }
    buildTypes {
        release {
            if (rutaLlave) signingConfig signingConfigs.release
        }
    }
}
`;
writeFileSync(archivo, gradle);
console.log('build.gradle ajustado (versión ' + (process.env.GITHUB_RUN_NUMBER || '1') + ').');
