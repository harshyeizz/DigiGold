const STORAGE_KEY = 'digigold.v01.providers';
const providerInputs = [...document.querySelectorAll('#provider-list input[type="checkbox"]')];
const status = document.getElementById('save-status');

function loadProviders() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    providerInputs.forEach(input => { input.checked = saved.includes(input.value); });
  } catch (error) {
    console.warn('Could not load saved provider selections.', error);
  }
}

document.getElementById('save-providers').addEventListener('click', () => {
  const selected = providerInputs.filter(input => input.checked).map(input => input.value);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    status.textContent = selected.length
      ? `Saved ${selected.length} provider${selected.length === 1 ? '' : 's'} on this device.`
      : 'Your selection is saved. You can choose providers whenever you are ready.';
  } catch (error) {
    status.textContent = 'Storage is unavailable in this browser right now.';
  }
});

loadProviders();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline setup unavailable:', error)));
}
