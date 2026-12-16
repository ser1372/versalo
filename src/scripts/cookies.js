const KEY = 'versalo-cookie-consent';
const banner = document.getElementById('cookies');

function read() {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null;
	}
}

function save(value) {
	try {
		localStorage.setItem(KEY, value);
	} catch {
		return;
	}
}

if (!read()) banner.hidden = false;

banner.addEventListener('click', (e) => {
	const button = e.target.closest('[data-consent]');
	if (!button) return;
	save(button.dataset.consent);
	banner.hidden = true;
});
