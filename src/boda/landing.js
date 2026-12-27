import { LANDING_WHATSAPP_TEXT } from "./constants.js";
import { mountPage } from "./page.js";

mountPage("landing");

const share = document.getElementById("share-whatsapp");
if (share) {
  share.href = `https://wa.me/?text=${encodeURIComponent(LANDING_WHATSAPP_TEXT)}`;
  share.target = "_blank";
  share.rel = "noopener noreferrer";
}
