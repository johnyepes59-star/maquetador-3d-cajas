import { getStore } from '@netlify/blobs';

const store = getStore('maquetas-publicas');
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

export default async (request) => {
  try {
    if (request.method === 'POST') {
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > 4_500_000) {
        return json({ error: 'El proyecto supera el límite de publicación de 4.5 MB.' }, 413);
      }
      let data;
      try { data = JSON.parse(raw); } catch { return json({ error: 'El proyecto no tiene un formato JSON válido.' }, 400); }
      if (!data || typeof data !== 'object' || typeof data.art !== 'string' || !(Array.isArray(data.layers) || Array.isArray(data.masks))) {
        return json({ error: 'Faltan datos necesarios para publicar la maqueta.' }, 400);
      }
      if (data.name) data.name = String(data.name).slice(0, 120);
      const id = crypto.randomUUID();
      await store.setJSON(id, data);
      return json({ id });
    }

    if (request.method === 'GET') {
      const id = new URL(request.url).searchParams.get('id') || '';
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: 'Enlace no válido.' }, 400);
      const data = await store.get(id, { type: 'json' });
      if (!data) return json({ error: 'Esta maqueta no existe o ya no está disponible.' }, 404);
      return json({ data });
    }

    return json({ error: 'Método no permitido.' }, 405);
  } catch (error) {
    console.error('Error en publicación de maqueta:', error);
    return json({ error: 'Ocurrió un error al procesar la maqueta.' }, 500);
  }
};
