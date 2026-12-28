"use strict";
{
  const icon = `
    <svg viewBox="0 0 64 88" aria-hidden="true">
      <path d="M18 2H54V78H2V18ZM18 2V18H2" class="page"/><path d="M62 10V86H9" class="page"/>
      <path d="M18 27H39M11 36H46M11 45H46M11 54H46M11 63H46M11 71H33" class="text"/>
    </svg>`;

  const list = document.getElementById("credential-list");
  for (const { name, file } of window.CREDENTIALS || []) {
    const card = document.createElement("li");
    card.innerHTML = `${icon}<h2></h2>`;
    card.querySelector("h2").textContent = name;

    const button = document.createElement(file ? "a" : "span");
    if (file) {
      button.className = "button";
      button.href = file;
      button.download = "";
      button.textContent = "Download";
      button.setAttribute("aria-label", `Download ${name}`);
    } else {
      button.className = "pending";
      button.textContent = "To be added";
    }
    card.append(button);
    list.append(card);
  }

  document.getElementById("year").textContent = new Date().getFullYear();
}
