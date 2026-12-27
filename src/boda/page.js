import { bindChrome, footerHtml, headerHtml } from "./chrome.js";

export function mountPage(active) {
  const header = document.getElementById("mbv-header-root");
  const footer = document.getElementById("mbv-footer-root");
  if (header) header.outerHTML = headerHtml(active);
  if (footer) footer.outerHTML = footerHtml();
  bindChrome();
}
