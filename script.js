// Add your WhatsApp number in international format, without +, spaces or dashes.
// Example format only: 923001234567
const FONO_WHATSAPP_NUMBER = "923117329923";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!/^[0-9]{10,15}$/.test(FONO_WHATSAPP_NUMBER)) {
    alert("WhatsApp contact is not configured correctly. Please contact Fono Energy by email.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Fono Energy Group of Companies, I would like to request a solar quote.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Project location: ${data.get("location") || "Not specified"}`,
    `Project details: ${data.get("message") || "Not specified"}`
  ].join("\n");
  window.open(`https://wa.me/${FONO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
