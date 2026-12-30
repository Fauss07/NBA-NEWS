import { SITE_URL } from "../seo/site";

function cargarImagen(src) {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = no;
    img.src = src;
  });
}

// Dibuja el equipo ideal en un canvas (1080x1350) y devuelve un Blob PNG listo para descargar o compartir.
export async function crearImagenEquipo(jugadores) {
  try { await document.fonts.ready; } catch { /* sin fuentes */ }
  const W = 1080, H = 1350;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");

  // Fondo
  g.fillStyle = "#0a0c11";
  g.fillRect(0, 0, W, H);
  const luz = g.createRadialGradient(W / 2, 0, 50, W / 2, 0, 800);
  luz.addColorStop(0, "rgba(255,138,31,0.35)");
  luz.addColorStop(1, "rgba(255,138,31,0)");
  g.fillStyle = luz;
  g.fillRect(0, 0, W, H);

  // Encabezado
  try {
    const logo = await cargarImagen("/icons/logo.webp");
    g.drawImage(logo, 70, 60, 120, 120);
  } catch { /* sigue sin logo */ }
  g.fillStyle = "#f3f5f9";
  g.font = "800 64px Orbitron, Inter, sans-serif";
  g.fillText("MI EQUIPO IDEAL", 215, 130);
  g.fillStyle = "#ff8a1f";
  g.font = "600 30px Inter, sans-serif";
  g.fillText("NBA NEWS", 217, 175);

  // Jugadores (hasta 8)
  const lista = jugadores.slice(0, 8);
  const alto = 128, y0 = 250;
  lista.forEach((j, i) => {
    const y = y0 + i * (alto + 14);
    g.fillStyle = "#151922";
    g.beginPath(); g.roundRect(70, y, W - 140, alto, 24); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.08)"; g.lineWidth = 2; g.stroke();

    g.fillStyle = "rgba(255,138,31,0.16)";
    g.beginPath(); g.arc(142, y + alto / 2, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ff8a1f";
    g.font = "800 40px Inter, sans-serif";
    g.textAlign = "center";
    g.fillText((j.nombre || "?").charAt(0).toUpperCase(), 142, y + alto / 2 + 14);

    g.textAlign = "left";
    g.fillStyle = "#f3f5f9";
    g.font = "700 40px Inter, sans-serif";
    g.fillText(recortar(g, j.nombre, 560), 210, y + 58);
    g.fillStyle = "#a7aebd";
    g.font = "500 30px Inter, sans-serif";
    g.fillText(recortar(g, j.equipo || "", 560), 210, y + 100);

    if (j.posicion) {
      g.font = "800 28px Inter, sans-serif";
      const t = j.posicion.toUpperCase();
      const w = g.measureText(t).width + 40;
      g.fillStyle = "rgba(255,138,31,0.16)";
      g.beginPath(); g.roundRect(W - 70 - 30 - w, y + alto / 2 - 28, w, 56, 28); g.fill();
      g.fillStyle = "#ff8a1f";
      g.fillText(t, W - 70 - 30 - w + 20, y + alto / 2 + 10);
    }
  });

  if (jugadores.length > 8) {
    g.fillStyle = "#737b8c";
    g.font = "500 28px Inter, sans-serif";
    g.fillText(`+ ${jugadores.length - 8} más`, 80, y0 + 8 * (alto + 14) + 20);
  }

  // Pie
  g.textAlign = "center";
  g.fillStyle = "#737b8c";
  g.font = "500 30px Inter, sans-serif";
  g.fillText(`Armá el tuyo en ${SITE_URL.replace("https://", "")}`, W / 2, H - 50);

  return new Promise((ok) => c.toBlob(ok, "image/png"));
}

function recortar(g, texto, maxAncho) {
  if (g.measureText(texto).width <= maxAncho) return texto;
  let t = texto;
  while (t.length > 1 && g.measureText(t + "…").width > maxAncho) t = t.slice(0, -1);
  return t + "…";
}

// Intenta compartir con el menú del celular; si no se puede, descarga la imagen.
export async function compartirOdescargar(blob) {
  const archivo = new File([blob], "mi-equipo-ideal-nba.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo], title: "Mi equipo ideal de la NBA", text: `Mi equipo ideal de la NBA. Armá el tuyo en ${SITE_URL}` });
      return;
    } catch (e) {
      if (e.name === "AbortError") return; // el usuario canceló
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = archivo.name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
