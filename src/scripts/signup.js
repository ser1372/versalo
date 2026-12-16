window.dataLayer = window.dataLayer || [];

const form = document.getElementById('signup-form');
const success = document.getElementById('signup-success');
const button = form.querySelector('button[type="submit"]');
const LOCK_MS = 800;
const DONE = 'Thanks! You are signed up for the Starter plan. We will be in touch shortly.';
const REPEAT = 'You are already signed up with this email.';
const signedUp = new Set();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fields = [
	{
		input: document.getElementById('name'),
		error: document.getElementById('name-error'),
		check: function (v) {
			return v ? '' : 'Please enter your name.';
		},
	},
	{
		input: document.getElementById('email'),
		error: document.getElementById('email-error'),
		check: function (v) {
			if (!v) return 'Please enter your email.';
			return EMAIL.test(v) ? '' : 'Please enter a valid email, like you@store.com.';
		},
	},
];

function validate(f) {
	const message = f.check(f.input.value.trim());
	f.error.textContent = message;
	f.error.hidden = !message;
	if (message) f.input.setAttribute('aria-invalid', 'true');
	else f.input.removeAttribute('aria-invalid');
	return !message;
}

form.hidden = false;

fields.forEach(function (f) {
	f.input.addEventListener('input', function () {
		if (f.input.hasAttribute('aria-invalid')) validate(f);
	});
});

form.addEventListener('submit', function (e) {
	e.preventDefault();
	if (button.disabled) return;
	const invalid = fields.filter(function (f) {
		return !validate(f);
	});
	if (invalid.length) {
		success.hidden = true;
		invalid[0].input.focus();
		return;
	}
	const email = fields[1].input.value.trim().toLowerCase();
	const repeat = signedUp.has(email);
	signedUp.add(email);

	form.reset();
	success.textContent = repeat ? REPEAT : DONE;
	success.hidden = false;
	success.focus();
	if (repeat) return;

	window.dataLayer.push({ event: 'generate_lead', plan: 'starter' });

	button.disabled = true;
	button.classList.add('is-loading');
	setTimeout(function () {
		button.disabled = false;
		button.classList.remove('is-loading');
	}, LOCK_MS);
});
