const demo = document.querySelector(".demo");
const switcher = demo.querySelector(".switcher");
const source = demo.querySelector('[data-field="source"]');
const tracking = demo.querySelector('[data-field="tracking"]');
const fixed = demo.querySelector('[data-field="fixed"]');

function updateEvidence() {
  const selected = switcher.querySelector("input:checked");
  const changed = selected.value === "modified";

  source.textContent = selected.dataset.amount;
  tracking.textContent = selected.dataset.amount;
  fixed.textContent = changed ? demo.dataset.mismatch : demo.dataset.match;
  fixed.classList.toggle("mismatch", changed);
}

switcher.addEventListener("change", updateEvidence);
updateEvidence();
switcher.hidden = false;
