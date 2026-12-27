import QRCode from "qrcode";

const QR_OPTIONS = {
  errorCorrectionLevel: "M",
  margin: 1,
  color: { dark: "#8b1e3f", light: "#ffffff" },
};

export async function renderQrSvg(target, url) {
  const svg = await QRCode.toString(url, { ...QR_OPTIONS, type: "svg", width: 280 });
  target.innerHTML = svg;
  const node = target.querySelector("svg");
  if (node) {
    node.setAttribute("role", "img");
    node.setAttribute("aria-label", `Código QR hacia ${url}`);
    node.style.width = "100%";
    node.style.height = "auto";
    node.style.display = "block";
  }
  return svg;
}

export async function renderQrCanvas(canvas, url) {
  await QRCode.toCanvas(canvas, url, { ...QR_OPTIONS, width: 280 });
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Código QR hacia ${url}`);
}

export async function qrPngDataUrl(url) {
  return QRCode.toDataURL(url, { ...QR_OPTIONS, width: 720, type: "image/png" });
}

export async function downloadQrPng(url, filename) {
  const dataUrl = await qrPngDataUrl(url);
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
