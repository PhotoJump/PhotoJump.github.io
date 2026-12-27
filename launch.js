// Public links only. Never add credentials here.
const LAUNCH_ENABLED = true;

const LINKS = {
  monthly_firefox: "https://checkout.freemius.com/app/46848/plan/82525/licenses/1/?trial=true&billing_cycle=monthly",
  monthly_chrome: "https://checkout.freemius.com/app/46846/plan/82522/?billing_cycle=monthly&trial=paid",
  monthly_edge: "https://checkout.freemius.com/app/46847/plan/82524/?billing_cycle=monthly&trial=paid",
  annual: "https://checkout.freemius.com/bundle/46844/plan/82519/?billing_cycle=annual",
  lifetime: "https://checkout.freemius.com/bundle/46844/plan/82519/?billing_cycle=lifetime",
  install_firefox: "https://photojump.pages.dev/install-firefox.html",
  install_chrome: "https://photojump.pages.dev/install-desktop.html#chrome",
  install_edge: "https://photojump.pages.dev/install-desktop.html#edge"
};

const dialog = document.getElementById('launch-dialog');

document.querySelectorAll('.launch-action').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.key === 'monthly'
    ? 'monthly_' + document.getElementById('browser-choice').value
    : button.dataset.key;

  const url = LINKS[key];

  if (LAUNCH_ENABLED && location.hostname === 'photojump.pages.dev' && url && url.startsWith('https://')) {
    location.assign(url);
    return;
  }

  document.getElementById('dialog-message').textContent =
    key === 'monthly_firefox'
      ? 'Firefox checkout is not yet open to the public.'
      : 'This option is coming soon and is not available for purchase or installation yet.';

  dialog.showModal();
}));
