"use strict";
{
  const add = (parent, tag, text, className) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
  };

  const page = document.getElementById("credential-list");
  for (const { group, items } of window.CREDENTIALS || []) {
    const section = add(page, "section");
    add(section, "h2", group);
    const list = add(section, "dl");
    for (const { name, note, value } of items) {
      const row = add(list, "div");
      const term = add(row, "dt", name);
      if (note) add(term, "small", note);
      const filled = (value || "").trim();
      add(row, "dd", filled || "To be added", filled ? "" : "pending");
    }
  }

  document.getElementById("year").textContent = new Date().getFullYear();
}
