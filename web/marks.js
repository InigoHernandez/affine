// SPDX-License-Identifier: MPL-2.0
// AFFINE's site: the printed marks, after The Designers Republic's grammar (katakana, catalogue codes, barcodes, a
// running band; their work is the reference, none of it is used here). [data-bars]: a barcode drawn from its code,
// the same bars for the same code. .tick__run: a band's words run twice, so it loops without a seam.
"use strict";
(() => {
  // a barcode: guard bars, then four bars or gaps a character, 1-3 units wide from its char code
  document.querySelectorAll("[data-bars]").forEach((el) => {
    const u = [1, 1, 1, 1];
    for (const ch of el.dataset.bars) {
      const c = ch.charCodeAt(0);
      u.push(1 + (c % 3), 1 + ((c >> 2) % 2), 1 + ((c >> 3) % 3), 1 + ((c >> 1) % 2));
    }
    u.push(1, 1, 1, 1, 1);
    let x = 0, r = "";
    u.forEach((n, i) => { if (!(i & 1)) r += `<rect x="${x}" width="${n}" height="1"/>`; x += n; });
    el.style.setProperty("--bw", x);
    el.innerHTML = `<svg viewBox="0 0 ${x} 1" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${r}</svg>`;
  });
  // a band: its words twice (the copy hidden from screen readers), so -50 % lands where it began
  document.querySelectorAll(".tick__run").forEach((run) => {
    const copy = [...run.children].map((c) => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); return k; });
    run.append(...copy);
  });
})();
