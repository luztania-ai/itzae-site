const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { "content-type": "application/json" } });
const clean = (v, n = 300) => String(v ?? "").trim().slice(0, n);
export const authed = (req, env) => { const s = String(env.ADMIN_PASSWORD || "").trim(); const h = String(req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim(); let d = h; try { d = decodeURIComponent(h); } catch (e) {} return !!s && (d === s || h === s); };

export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: "JSON inválido" }, 400); }
  if (b.website) return json({ ok: true, folio: "—" }); // honeypot anti-spam
  const r = {
    servicio: clean(b.servicio, 120), fecha: clean(b.fecha, 10), horario: clean(b.horario, 30),
    adultos: Math.min(Math.max(parseInt(b.adultos) || 0, 0), 60), ninos: Math.min(Math.max(parseInt(b.ninos) || 0, 0), 60),
    nombre: clean(b.nombre, 120), telefono: clean(b.telefono, 30), email: clean(b.email, 120),
    extras: clean(b.extras, 120), notas: clean(b.notas, 600)
  };
  if (!r.servicio || !/^\d{4}-\d{2}-\d{2}$/.test(r.fecha) || r.adultos < 1 || !r.nombre || r.telefono.replace(/\D/g, "").length < 8)
    return json({ error: "Faltan datos obligatorios" }, 400);
  const folio = "IT-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  await env.DB.prepare(
    "INSERT INTO reservas (folio,creado,servicio,fecha,horario,adultos,ninos,nombre,telefono,email,extras,notas) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)"
  ).bind(folio, new Date().toISOString(), r.servicio, r.fecha, r.horario, r.adultos, r.ninos, r.nombre, r.telefono, r.email, r.extras, r.notas).run();
  return json({ ok: true, folio });
}

export async function onRequestGet({ request, env }) {
  if (!authed(request, env)) return json({ error: "No autorizado" }, 401);
  const { results } = await env.DB.prepare("SELECT * FROM reservas ORDER BY id DESC LIMIT 1000").all();
  return json({ reservas: results });
}
