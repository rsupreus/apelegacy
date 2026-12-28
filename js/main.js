"use strict";
{
  /* ---------- Services ---------- */

  const wheels = (y, r, ...xs) => xs.map(x =>
    `<circle cx="${x}" cy="${y}" r="${r}" class="tire"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" class="hub"/>`).join("");
  const road = `<rect y="136" width="480" height="4" class="road"/>`;

  // Side views, facing left, drawn to roughly the same scale.
  const pictures = {
    hotshot: `
      <path d="M66 120V97q0-7 8-8l31-4 19-22q3-4 9-4h50q6 0 6 6v20h55v35z" class="body"/>
      <path d="M116 85l15-17h20v17zM157 68h25v17h-25z" class="glass"/>
      <path d="M212 85V74h32l20 27h166v12H256l-20-28z" class="body"/>
      <rect x="276" y="65" width="56" height="35" class="load"/><rect x="340" y="75" width="66" height="25" class="load"/>
      ${wheels(122, 14, 97, 211)}${wheels(124, 12, 345, 373)}${road}`,
    semi: `
      <path d="M14 122V80q0-6 6-7l42-4 10-29q2-5 7-5h47v72h48v15z" class="body"/>
      <path d="M70 68l9-25h19v25z" class="glass"/>
      <rect x="129" y="18" width="6" height="88" class="body"/>
      <rect x="142" y="18" width="330" height="86" rx="3" class="load"/><rect x="142" y="104" width="330" height="7" class="body"/>
      ${wheels(121, 15, 42, 156, 189, 409, 442)}${road}`
  };

  const list = document.getElementById("service-list");
  for (const service of window.SERVICES || []) {
    const item = document.createElement("li");
    item.innerHTML =
      `<svg viewBox="0 0 480 140" aria-hidden="true">${pictures[service.picture] || pictures.semi}</svg><h3></h3><p></p>`;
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
