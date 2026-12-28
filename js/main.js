"use strict";
{
  /* ---------- Services ---------- */

  // Side view of a trailer holding the given number of pallets (up to 6).
  const trailer = pallets => `
    <rect x="6" y="10" width="208" height="54" rx="3" class="line"/>
    ${Array.from({ length: pallets }, (_, i) =>
      `<rect x="${13 + i * 33}" y="26" width="29" height="32" class="fill"/>`).join("")}
    <path d="M6 70H214" class="line"/>
    <circle cx="160" cy="79" r="9" class="wheel"/><circle cx="184" cy="79" r="9" class="wheel"/>`;

  const stop = (x, y) => `<circle cx="${x}" cy="${y}" r="8" class="stop"/>`;

  const pictures = {
    full: trailer(6),
    partial: trailer(2),
    long: `<path d="M12 74C70 74 62 20 112 20S156 58 208 16" class="route"/>${stop(12, 74)}${stop(208, 16)}`,
    local: `<path d="M50 66L88 28L130 60L170 32" class="route"/>${stop(50, 66)}${stop(88, 28)}${stop(130, 60)}${stop(170, 32)}`,
    repeat: `<path d="M24 45C60 4 160 4 196 45C160 86 60 86 24 45Z" class="route"/>${stop(24, 45)}${stop(196, 45)}`
  };

  const list = document.getElementById("service-list");
  for (const service of window.SERVICES || []) {
    const item = document.createElement("li");
    item.innerHTML =
      `<svg viewBox="0 0 220 90" aria-hidden="true">${pictures[service.picture] || pictures.full}</svg><h3></h3><p></p>`;
    item.querySelector("h3").textContent = service.name;
    item.querySelector("p").textContent = service.text;
    list.append(item);
  }

  /* ---------- Quote request: opens a filled-in email ---------- */

  const form = document.getElementById("quote");
  const result = document.getElementById("q-result");
  const status = document.getElementById("q-status");
  let message = "";

  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    message = [...data]
      .filter(([, value]) => value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`)
      .join("\r\n");
    const subject = `Quote request: ${data.get("Pickup").trim()} to ${data.get("Delivery").trim()}`;

    status.textContent =
      `Your email app should open now. Press send there to finish. If it doesn’t open, copy the request and email it to ${form.dataset.to}.`;
    result.hidden = false;
    location.href =
      `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  });

  document.getElementById("q-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = `Copied. Paste it into an email to ${form.dataset.to}.`;
    } catch {
      status.textContent = `Couldn’t copy. Please call 907-947-7530 or email ${form.dataset.to}.`;
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
}
