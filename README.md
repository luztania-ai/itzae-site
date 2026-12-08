# Itzae Tours Bacalar — sitio + motor de reservas + dashboard

Todo se hospeda en UN proyecto de Cloudflare Pages (gratis):
- `tudominio.com` → sitio con motor de reservas
- `app.tudominio.com` → dashboard (protegido con contraseña)
- Las reservas se guardan en Cloudflare D1 (base de datos gratuita).

## Antes de publicar
Edita `config.js`: nombre, WhatsApp (formato 52 + 10 dígitos), servicios, precios (`price`), horarios y extras.

## Publicar (la base de datos ya está creada y con la tabla lista)
Necesitas Node.js (nodejs.org) y una terminal dentro de esta carpeta:
1. `npx wrangler login` (se abre el navegador; entra a tu cuenta de Cloudflare)
2. `npx wrangler pages project create itzae-tours --production-branch=main`
3. `npx wrangler pages secret put ADMIN_PASSWORD --project-name=itzae-tours` (escribe la contraseña del dashboard)
4. `npx wrangler pages deploy . --project-name=itzae-tours`
5. Cloudflare → Workers & Pages → itzae-tours → Custom domains: agrega `itzaetoursbacalar.com`, `www.itzaetoursbacalar.com` y `app.itzaetoursbacalar.com`.
   (Antes borra en DNS el registro A y el CNAME www viejos de Squarespace/Wix si estorban.)

Nota: arrastrar la carpeta en el panel NO sirve, porque las funciones (`functions/`) requieren wrangler o Git.
El binding de la base (D1 `itzae-reservas`) ya viene en `wrangler.toml`.

## Probar en local
`npx wrangler pages dev . --d1=DB` (y define ADMIN_PASSWORD en un archivo `.dev.vars`).
