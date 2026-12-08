// app.tudominio.com muestra el dashboard; el dominio principal muestra el sitio.
export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.hostname.startsWith("app.") && !url.pathname.startsWith("/api/")) {
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return env.ASSETS.fetch(new URL("/dashboard/", url));
    }
  }
  return next();
}
