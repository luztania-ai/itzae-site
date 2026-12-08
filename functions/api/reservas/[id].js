import { authed } from "./index.js";
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { "content-type": "application/json" } });
const ESTADOS = ["nueva", "contactada", "confirmada", "cancelada"];

export async function onRequestPatch({ request, env, params }) {
  if (!authed(request, env)) return json({ error: "No autorizado" }, 401);
  const b = await request.json().catch(() => ({}));
  if (b.estado && !ESTADOS.includes(b.estado)) return json({ error: "Estado inválido" }, 400);
  await env.DB.prepare("UPDATE reservas SET estado = COALESCE(?, estado), notas_internas = COALESCE(?, notas_internas) WHERE id = ?")
    .bind(b.estado ?? null, b.notas_internas === undefined ? null : String(b.notas_internas).slice(0, 1000), params.id).run();
  return json({ ok: true });
}
