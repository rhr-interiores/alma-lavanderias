// Cuenta visitas y toques en WhatsApp, mapa y reseñas. Sin cookies ni datos personales.
// Los números se ven en https://alma-calendario.ruben92arq.workers.dev/visitas
(() => {
  if (location.hostname !== "www.almalavanderias.com.uy" || !navigator.sendBeacon) return;
  const avisar = datos => navigator.sendBeacon("https://alma-calendario.ruben92arq.workers.dev/contar", JSON.stringify(datos));

  const visita = () => {
    const parametros = new URLSearchParams(location.search);
    let anterior = "";
    try { anterior = new URL(document.referrer).hostname; } catch {}
    avisar({
      t: "visita",
      p: location.pathname,
      r: anterior === location.hostname ? "" : anterior,
      c: parametros.has("gclid") ? "anuncio" : parametros.get("utm_source") || ""
    });
  };
  if (document.prerendering) document.addEventListener("prerenderingchange", visita, { once: true });
  else visita();

  document.addEventListener("click", e => {
    const enlace = e.target.closest("a[href]");
    if (!enlace) return;
    if (enlace.hostname === "wa.me") avisar({ t: "whatsapp" });
    else if (enlace.href.includes("/writereview")) avisar({ t: "resena" });
    else if (enlace.href.includes("google.com/maps") && !enlace.closest(".resenas-botones")) avisar({ t: "mapa" });
  });
})();
