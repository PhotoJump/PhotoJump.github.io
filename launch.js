// Public links only. Never add credentials here.
const LAUNCH_ENABLED = false;
const LINKS = {monthly_firefox:"", monthly_chrome:"", monthly_edge:"", annual:"", lifetime:"", install_firefox:"", install_chrome:"", install_edge:""};
const dialog = document.getElementById('launch-dialog');
document.querySelectorAll('.launch-action').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.key === 'monthly' ? 'monthly_'+document.getElementById('browser-choice').value : button.dataset.key;
  const url = LINKS[key];
  if (LAUNCH_ENABLED && url && url.startsWith('https://')) { location.assign(url); return; }
  document.getElementById('dialog-message').textContent = button.dataset.label + (button.dataset.key === 'monthly' ? ' — '+document.getElementById('browser-choice').selectedOptions[0].textContent : '') + ' will be available when Photo Jump launches. No payment or download is available yet.';
  dialog.showModal();
}));
