# Graphify · mapa del código para el asistente de IA

[Graphify](https://github.com/Graphify-Labs/graphify) convierte el repositorio en un **grafo de conocimiento**
(qué archivo contiene qué función, quién llama a quién). El asistente de IA (Claude Code u otro)
lo consulta en lugar de leer archivo por archivo.

- **Qué es:** una herramienta de línea de comandos en Python, publicada en PyPI como `graphifyy`.
  **No** forma parte de la web ni del APK: no se copia a `web/` ni cambia la publicación.
- **Licencia:** Apache-2.0 (partes antiguas bajo MIT). Uso libre, también institucional.
- **Versión fijada:** `0.9.130` (revisada el 15/12/2026).
- **Privacidad:** el análisis del código se hace **en tu PC**, sin IA y sin enviar nada a internet.
  Solo si analizas documentos, PDF o imágenes usa el modelo del asistente o una clave de API que configures.

## Instalar (una vez, en tu PC)

Necesita Python 3.11.5 o superior y [uv](https://docs.astral.sh/uv/) (o `pipx`).

```
uv tool install graphifyy==0.9.130
```

## Usar

Desde la carpeta del repositorio:

```
graphify update .                 # crea o actualiza el grafo (graphify-out/)
graphify query "llamarApi"        # pregunta al grafo
graphify explain "llamarApi()"    # explica una función y sus conexiones
```

Abre `graphify-out/graph.html` en el navegador para ver el mapa interactivo.
`graphify-out/` está en `.gitignore`: se genera en cada PC y no se sube.
`.graphifyignore` indica qué carpetas no analizar (`node_modules/`, `android/`).

## Conectarlo al asistente (opcional)

```
graphify install --project        # Claude Code, solo este repositorio
```

Esto crea `.claude/skills/graphify/` y además instala *hooks* que se ejecutan antes de cada
búsqueda o lectura de archivos del asistente. Revisa los cambios con `git diff` antes de subirlos.
Para quitarlo: `graphify uninstall`.

## Revisión de seguridad hecha

- Sin telemetría ni analítica en el código. Solo imprime un enlace publicitario a su servicio de pago (app.graphify.com).
- Las conexiones a internet son solo las que pides (`graphify add <url>`, con filtro anti-SSRF) o las APIs de IA que configures.
- Sin código ofuscado, `eval` ni `exec`.
- Proyecto activo (último cambio 13/12/2026), con política de seguridad (`SECURITY.md`) y CI.
