// Hero demo: the language pills swap the text of the sample product page
// and highlight the matching row in the translations panel.
const tabs = document.querySelectorAll('.demo-tab');
const page = document.getElementById('demo-page');
const rows = document.querySelectorAll('.panel-row');
const parts = {
	path: document.getElementById('demo-path'),
	title: document.getElementById('demo-title'),
	text: document.getElementById('demo-text'),
	cta: document.getElementById('demo-cta'),
};

tabs.forEach((tab) => {
	tab.addEventListener('click', () => {
		const data = tab.dataset;
		tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
		rows.forEach((r) => r.classList.toggle('is-active', r.dataset.lang === data.lang));
		page.lang = data.lang;
		parts.path.textContent = data.path;
		parts.title.textContent = data.title;
		parts.text.textContent = data.text;
		parts.cta.textContent = data.cta;
	});
});
