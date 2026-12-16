// Hero demo: the language tabs swap the text of the sample product card.
const tabs = document.querySelectorAll('.demo-tab');
const card = document.getElementById('demo-card');
const parts = {
	title: document.getElementById('demo-title'),
	text: document.getElementById('demo-text'),
	cta: document.getElementById('demo-cta'),
};

tabs.forEach((tab) => {
	tab.addEventListener('click', () => {
		tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
		card.lang = tab.dataset.lang;
		parts.title.textContent = tab.dataset.title;
		parts.text.textContent = tab.dataset.text;
		parts.cta.textContent = tab.dataset.cta;
	});
});
