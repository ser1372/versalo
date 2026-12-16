// Feature tabs: one panel visible at a time, arrow keys move between tabs.
const tabs = Array.from(document.querySelectorAll('.feature-tab'));
const panels = document.querySelectorAll('.feature-panel');

function select(tab) {
	tabs.forEach((t) => {
		const on = t === tab;
		t.setAttribute('aria-selected', String(on));
		t.tabIndex = on ? 0 : -1;
	});
	panels.forEach((p) => {
		p.hidden = p.id !== tab.getAttribute('aria-controls');
	});
}

tabs.forEach((tab, i) => {
	tab.addEventListener('click', () => select(tab));
	tab.addEventListener('keydown', (e) => {
		if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
		const step = e.key === 'ArrowRight' ? 1 : -1;
		const next = tabs[(i + step + tabs.length) % tabs.length];
		select(next);
		next.focus();
	});
});
