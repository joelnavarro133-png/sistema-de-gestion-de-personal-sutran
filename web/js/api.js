// Conecta la página con el Apps Script publicado como aplicación web.
// Uso: const r = await llamarApi('nombreDeFuncion', [arg1, arg2]);
// En Apps Script, doPost(e) debe leer JSON.parse(e.postData.contents) → { accion, args }
// y responder con ContentService.createTextOutput(JSON.stringify(...)).setMimeType(ContentService.MimeType.JSON).
// Se envía como text/plain para evitar la verificación CORS previa (preflight).
async function llamarApi(accion, args) {
  const cfg = window.APP_CONFIG || {};
  if (!cfg.API_URL || cfg.API_URL.includes('PEGA_AQUI')) {
    throw new Error('Falta configurar API_URL en web/js/config.js');
  }
  const control = new AbortController();
  const reloj = setTimeout(() => control.abort(), cfg.TIEMPO_MAXIMO_MS || 120000);
  try {
    const resp = await fetch(cfg.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion, args: args || [] }),
      redirect: 'follow',
      signal: control.signal
    });
    return await resp.json();
  } finally {
    clearTimeout(reloj);
  }
}
