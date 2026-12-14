"use strict";
const assert = require("node:assert/strict");

/** Verify the complete visible formula, including descendants of an unbroken term. */
async function assertMathLayout(page, containerSelector, formulaSelector) {
  const problems = await page.locator(containerSelector).evaluateAll((boxes, formulaSelector) => {
    const tolerance = 1;
    const problems = [];
    for (const box of boxes) {
      if (!box.getClientRects().length) continue;
      const boundary = box.getBoundingClientRect();
      for (const formula of box.querySelectorAll(formulaSelector)) {
        if (!formula.getClientRects().length) continue;
        for (const part of [formula, ...formula.querySelectorAll("*")]) {
          if (!part.getClientRects().length) continue;
          const rect = part.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) continue;
          if (rect.left < boundary.left - tolerance || rect.right > boundary.right + tolerance ||
              rect.top < boundary.top - tolerance || rect.bottom > boundary.bottom + tolerance) {
            problems.push({
              container: box.id || box.className,
              element: part.getAttribute("class") || part.localName,
              bounds: [rect.left, rect.top, rect.right, rect.bottom],
              containerBounds: [boundary.left, boundary.top, boundary.right, boundary.bottom]
            });
          }
        }
      }
    }
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth + tolerance) {
      problems.push({ page: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth });
    }
    return problems;
  }, formulaSelector);
  assert.deepEqual(problems, [], "visible mathematics must fit its container and viewport");
}

module.exports = { assertMathLayout };
