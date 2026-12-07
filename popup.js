'use strict';
const length = document.getElementById('length');
const symbols = document.getElementById('symbols');
const output = document.getElementById('length-value');
const results = document.getElementById('results');
const status = document.getElementById('status');
let generation = 0;
function render() {
  generation++;
  output.textContent = length.value;
  results.replaceChildren();
  const passwords = new Set();
  while (passwords.size < 3) passwords.add(generatePassword(Number(length.value), symbols.checked));
  for (const password of passwords) {
    const row = document.createElement('div');
    row.className = 'password-row';
    const value = document.createElement('code');
    value.className = 'password';
    value.textContent = password;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy';
    copy.textContent = 'Copy';
    copy.setAttribute('aria-label', 'Copy password option ' + (results.children.length + 1));
    copy.addEventListener('click', async () => {
      const current = generation;
      try {
        await navigator.clipboard.writeText(password);
        if (current !== generation) return;
        for (const button of results.querySelectorAll('button')) {
          button.textContent = 'Copy';
          button.classList.remove('copied');
        }
        copy.textContent = 'Copied';
        copy.classList.add('copied');
        status.textContent = 'Password copied to clipboard.';
      } catch {
        status.textContent = 'Copy failed. Select the password and copy manually.';
      }
    });
    row.append(value, copy);
    results.append(row);
  }
  status.textContent = 'Choose any password to copy.';
}
function saveSettings() {
  chrome.storage.local.set({length: Number(length.value), symbols: symbols.checked}).catch(() => {});
}
length.addEventListener('input', render);
length.addEventListener('change', saveSettings);
symbols.addEventListener('change', () => { render(); saveSettings(); });
document.getElementById('generate').addEventListener('click', render);
(async () => {
  try {
    const saved = await chrome.storage.local.get({length:16, symbols:true});
    if (Number.isInteger(saved.length) && saved.length >= 8 && saved.length <= 20) length.value = saved.length;
    if (typeof saved.symbols === 'boolean') symbols.checked = saved.symbols;
  } catch {}
  render();
})();
