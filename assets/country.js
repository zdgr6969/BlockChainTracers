(() => {
  const countryField = '0-1/country';

  function countryName(code) {
    if (typeof code !== 'string' || !/^[A-Z]{2}$/.test(code) || code === 'XX' || code === 'ZZ') return null;
    if (typeof Intl.DisplayNames !== 'function') return null;
    const name = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' }).of(code);
    return name && name !== code ? name : null;
  }

  async function findCountry(signal) {
    const options = { cache: 'no-store', credentials: 'same-origin', signal };
    try {
      const response = await fetch('visitor-country.php', options);
      if (response.ok) {
        const data = await response.json();
        const name = countryName(data.countryCode);
        if (name) return name;
      }
    } catch { /* Keep the country field editable when location is unavailable. */ }

    try {
      const response = await fetch('/cdn-cgi/trace', options);
      if (!response.ok) return null;
      const match = (await response.text()).match(/^loc=([A-Z]{2})\r?$/m);
      return match ? countryName(match[1]) : null;
    } catch {
      return null;
    }
  }

  window.addEventListener('hs-form-event:on-ready', async event => {
    const container = document.querySelector('.hs-form-frame[data-form-id]');
    if (!container || event.detail?.formId !== container.dataset.formId || !window.HubSpotFormsV4) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    try {
      const form = window.HubSpotFormsV4.getFormFromEvent(event);
      const initial = await form.getFieldValue(countryField);
      if (initial !== '' && initial != null) return;
      const name = await findCountry(controller.signal);
      if (!name) return;
      const current = await form.getFieldValue(countryField);
      if (current === '' || current == null) await form.setFieldValue(countryField, name);
    } catch { /* Geolocation is optional; visitors can enter their country. */ }
    finally { clearTimeout(timeout); }
  });
})();
