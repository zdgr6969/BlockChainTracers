const offers = [
  ['AML Reports', 'Automated risk assessment, in-depth reports, and analytics on cryptocurrency transactions for compliance needs and transaction filtering.', null],
  ['Fraud Alerts', 'Suspicious activity detection and notification system that prevents the acceptance of “dirty coins” from the dark web, hacks, scams, and other illegal sources.', null],
  ['Investigations', 'Tracing cryptocurrency assets in the act of cyberattacks, identifying money laundering methods and fraud actors in order to block and return stolen funds.', 'Report Your Case', 'asset-recovery.html'],
  ['Certification', 'Training program for compliance officers to gain a deeper understanding of the basics of blockchain analytics and AML fundamentals with the Block Chain Tracing toolset.', 'Book Consultation', 'https://globalledger.io/compliance-certification']
];
document.querySelectorAll('[data-offer]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-offer]').forEach(tab => { tab.classList.remove('active'); tab.setAttribute('aria-selected', 'false'); });
  button.classList.add('active'); button.setAttribute('aria-selected', 'true');
  const offer = offers[Number(button.dataset.offer)];
  document.querySelector('#offer-title').textContent = offer[0];
  document.querySelector('#offer-description').textContent = offer[1];
  const link = document.querySelector('#offer-link');
  link.hidden = !offer[2];
  if (offer[2]) {
    link.href = offer[3];
    link.textContent = `${offer[2]} ↗`;
  } else {
    link.removeAttribute('href');
    link.textContent = '';
  }
  window.siteLanguage?.refresh();
}));
document.addEventListener('site-language-change', () => document.querySelector('[data-offer].active')?.click());
const menu = document.querySelector('.nav');
document.querySelector('.mobile-toggle').addEventListener('click', event => {
  const open = menu.classList.toggle('open'); event.currentTarget.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-item > button').forEach(button => button.addEventListener('click', () => {
  const item = button.parentElement; const open = item.classList.toggle('open'); button.setAttribute('aria-expanded', String(open));
}));
const cookie = document.querySelector('#cookie');
if (localStorage.getItem('gl-cookie') === 'accepted') cookie.classList.add('hidden');
document.querySelector('#cookie-close').addEventListener('click', () => { localStorage.setItem('gl-cookie', 'accepted'); cookie.classList.add('hidden'); });

document.querySelector('.newsletter form')?.addEventListener('submit', event => { event.preventDefault(); document.querySelector('.form-message').textContent = 'Newsletter signup is not available yet.'; window.siteLanguage?.refresh(); });

