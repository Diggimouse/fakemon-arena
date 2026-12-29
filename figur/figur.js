// Trennt ein gemaltes Fakemon von seinem Hintergrund. Läuft als Worker, damit das Spiel flüssig bleibt.
// Hinein: { q } = 1024 × 1024 Bildpunkte als RGBA. Heraus: { teil } = geladener Anteil, dann { maske } = 1024 × 1024 Werte von 0 bis 1, oder { fehler }.
const VORRAT = 'figur-1', N = 1024, DATEI = { 'modell-1.onnx': 44177365, 'ort-wasm-simd-threaded.wasm': 14848852 }; // Grössen in Bytes. Neues Modell: neuer Dateiname und neue Nummer im Vorrat
const summe = Object.values(DATEI).reduce((a, b) => a + b, 0), da = {};
// Lädt nur beim ersten Mal aus dem Netz. Danach liegt die Datei auf dem Gerät, auch wenn der Browser seinen normalen Zwischenspeicher leert
async function hole(name) {
  let vorrat = null; try { vorrat = await caches.open(VORRAT); const r = await vorrat.match(name); if (r) { const b = await r.arrayBuffer(); if (b.byteLength === DATEI[name]) return b; } } catch { /* privater Modus: ohne Vorrat */ }
  const r = await fetch(name); if (!r.ok) throw new Error(`${name}: ${r.status}`);
  const b = new Uint8Array(DATEI[name]), l = r.body.getReader(); let n = 0;
  for (;;) { const { done, value } = await l.read(); if (done) break; if (n + value.length > b.length) throw new Error(`${name}: falsche Größe`); b.set(value, n); n += value.length; da[name] = n; postMessage({ teil: Object.values(da).reduce((x, y) => x + y, 0) / summe }); }
  if (n !== b.length) throw new Error(`${name}: unvollständig`);
  try { await vorrat?.put(name, new Response(b)); } catch { /* kein Platz: beim nächsten Mal wieder laden */ }
  return b.buffer;
}
onmessage = async ({ data: { q } }) => {
  try {
    importScripts('ort.wasm.min.js');
    const [modell, wasm] = await Promise.all(Object.keys(DATEI).map(hole)); postMessage({ teil: 1 });
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./', location.href).href; ort.env.wasm.wasmBinary = wasm;
    const s = await ort.InferenceSession.create(new Uint8Array(modell), { executionProviders: ['wasm'], enableCpuMemArena: false }), n = N * N, x = new Float32Array(n * 3);
    const lauf = async mitte => { for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) x[j * n + i] = q[i * 4 + j] / 255 - mitte[j]; const o = await s.run({ img: new ort.Tensor('float32', x, [1, 3, N, N]) }); return o.mask.data; };
    const m = Float32Array.from(await lauf([0, 0, 0])); let innen = 0, unklar = 0; for (const v of m) { if (v > 0.45) innen++; else if (v > 0.08) unklar++; }
    // Ist sich das Modell bei vielen Punkten unsicher (dunkle Figur vor dunklem Grund), hilft ein zweiter Blick mit anderer Helligkeit
    if (unklar > innen * 0.06) { const z = await lauf([0.485, 0.456, 0.406]); for (let i = 0; i < n; i++) if (z[i] > m[i]) m[i] = z[i]; }
    postMessage({ maske: m }, [m.buffer]);
  } catch (e) { postMessage({ fehler: String(e?.message || e) }); }
};
