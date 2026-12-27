const RESERVED = new Set(["crear", "maria-y-jose", "tienda", "ver"]);

export async function onRequest(context) {
  const slug = String(context.params.slug || "");
  if (!slug || RESERVED.has(slug)) {
    return context.next();
  }

  const assetUrl = new URL("/mibodaviva/ver/", context.request.url);
  return context.env.ASSETS.fetch(assetUrl);
}
