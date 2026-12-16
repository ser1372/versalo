import { test, expect } from '@playwright/test';

const LEAD = { event: 'generate_lead', plan: 'starter' };

async function spyOnDataLayer(page, initial) {
	await page.addInitScript((start) => {
		window.__pushes = [];
		const layer = start ?? [];
		const push = layer.push.bind(layer);
		layer.push = (...args) => {
			window.__pushes.push(args);
			return push(...args);
		};
		window.dataLayer = layer;
	}, initial);
}

const pushes = (page) => page.evaluate(() => window.__pushes);
const dataLayer = (page) => page.evaluate(() => JSON.parse(JSON.stringify(window.dataLayer)));

function form(page) {
	return {
		name: page.locator('#name'),
		email: page.locator('#email'),
		nameError: page.locator('#name-error'),
		emailError: page.locator('#email-error'),
		submit: page.locator('#signup-form button[type="submit"]'),
		success: page.locator('#signup-success'),
	};
}

test.beforeEach(async ({ page }) => {
	await spyOnDataLayer(page);
	await page.goto('./');
});

test.describe('form markup', () => {
	test('has labelled name and email fields and a submit button', async ({ page }) => {
		await expect(page.getByLabel('Name', { exact: true })).toHaveAttribute('name', 'name');
		await expect(page.getByLabel('Email', { exact: true })).toHaveAttribute('type', 'email');
		await expect(page.getByRole('button', { name: 'Sign up' })).toBeEnabled();
	});

	test('starts with no errors, no success message and no event', async ({ page }) => {
		const f = form(page);
		await expect(f.nameError).toBeHidden();
		await expect(f.emailError).toBeHidden();
		await expect(f.success).toBeHidden();
		expect(await pushes(page)).toEqual([]);
	});

	test('each error sits in the same field block as its input', async ({ page }) => {
		for (const id of ['name', 'email']) {
			const field = page.locator('.field', { has: page.locator(`#${id}`) });
			await expect(field.locator(`#${id}-error`)).toHaveCount(1);
			await expect(page.locator(`#${id}`)).toHaveAttribute('aria-describedby', `${id}-error`);
		}
	});
});

test.describe('validation', () => {
	test('empty form shows both errors and sends nothing', async ({ page }) => {
		const f = form(page);
		await f.submit.click();

		await expect(f.nameError).toBeVisible();
		await expect(f.nameError).toHaveText('Please enter your name.');
		await expect(f.emailError).toBeVisible();
		await expect(f.emailError).toHaveText('Please enter your email.');
		await expect(f.name).toHaveAttribute('aria-invalid', 'true');
		await expect(f.email).toHaveAttribute('aria-invalid', 'true');
		await expect(f.name).toBeFocused();
		await expect(f.success).toBeHidden();
		expect(await pushes(page)).toEqual([]);
	});

	test('error is shown directly below its own field', async ({ page }) => {
		const f = form(page);
		await f.submit.click();

		for (const [input, error] of [
			[f.name, f.nameError],
			[f.email, f.emailError],
		]) {
			const inputBox = await input.boundingBox();
			const errorBox = await error.boundingBox();
			expect(errorBox.y).toBeGreaterThanOrEqual(inputBox.y + inputBox.height);
			expect(errorBox.y - (inputBox.y + inputBox.height)).toBeLessThan(24);
		}
		const nameErrorBox = await f.nameError.boundingBox();
		const emailBox = await f.email.boundingBox();
		expect(nameErrorBox.y).toBeLessThan(emailBox.y);
	});

	test('empty name with a valid email shows only the name error', async ({ page }) => {
		const f = form(page);
		await f.email.fill('ada@store.com');
		await f.submit.click();

		await expect(f.nameError).toBeVisible();
		await expect(f.emailError).toBeHidden();
		await expect(f.email).not.toHaveAttribute('aria-invalid', 'true');
		await expect(f.success).toBeHidden();
		expect(await pushes(page)).toEqual([]);
	});

	test('a name of only spaces counts as empty', async ({ page }) => {
		const f = form(page);
		await f.name.fill('   ');
		await f.email.fill('ada@store.com');
		await f.submit.click();

		await expect(f.nameError).toHaveText('Please enter your name.');
		expect(await pushes(page)).toEqual([]);
	});

	for (const bad of [
		'abc',
		'ada@',
		'@store.com',
		'ada@store',
		'ada@store.',
		'ada @store.com',
		'ada@@store.com',
		'ada@sto re.com',
	]) {
		test(`invalid email "${bad}" shows only the email error`, async ({ page }) => {
			const f = form(page);
			await f.name.fill('Ada');
			await f.email.fill(bad);
			await f.submit.click();

			await expect(f.emailError).toBeVisible();
			await expect(f.emailError).toHaveText(
				'Please enter a valid email, like you@store.com.',
			);
			await expect(f.email).toHaveAttribute('aria-invalid', 'true');
			await expect(f.email).toBeFocused();
			await expect(f.nameError).toBeHidden();
			await expect(f.success).toBeHidden();
			expect(await pushes(page)).toEqual([]);
		});
	}

	test('an error goes away as soon as the field is fixed', async ({ page }) => {
		const f = form(page);
		await f.submit.click();
		await expect(f.nameError).toBeVisible();

		await f.name.fill('Ada');
		await expect(f.nameError).toBeHidden();
		await expect(f.name).not.toHaveAttribute('aria-invalid', 'true');
		await expect(f.emailError).toBeVisible();
	});

	test('invalid values stay in the fields so they can be corrected', async ({ page }) => {
		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('abc');
		await f.submit.click();

		await expect(f.name).toHaveValue('Ada');
		await expect(f.email).toHaveValue('abc');
	});
});

test.describe('successful signup', () => {
	async function signUp(page) {
		const f = form(page);
		await f.name.fill('Ada Lovelace');
		await f.email.fill('ada@store.com');
		await f.submit.click();
		return f;
	}

	test('shows the success message and no errors', async ({ page }) => {
		const f = await signUp(page);

		await expect(f.success).toBeVisible();
		await expect(f.success).toContainText('signed up for the Starter plan');
		await expect(f.nameError).toBeHidden();
		await expect(f.emailError).toBeHidden();
	});

	test('does not reload or leave the page', async ({ page }) => {
		const url = page.url();
		let navigations = 0;
		page.on('framenavigated', (frame) => {
			if (frame === page.mainFrame()) navigations += 1;
		});
		const requests = [];
		page.on('request', (request) => requests.push(request.url()));
		await page.evaluate(() => {
			window.__sameDocument = true;
		});

		const f = await signUp(page);
		await expect(f.success).toBeVisible();

		expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
		expect(navigations).toBe(0);
		expect(page.url()).toBe(url);
		expect(requests).toEqual([]);
	});

	test('pushes exactly {event: "generate_lead", plan: "starter"}, once', async ({ page }) => {
		const f = await signUp(page);
		await expect(f.success).toBeVisible();

		expect(await pushes(page)).toEqual([[LEAD]]);
		expect(await dataLayer(page)).toEqual([LEAD]);
	});

	test('the event is already there in the same tick as the click', async ({ page }) => {
		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');

		const seen = await page.evaluate(() => {
			document.querySelector('#signup-form button[type="submit"]').click();
			return {
				layer: JSON.parse(JSON.stringify(window.dataLayer)),
				successHidden: document.getElementById('signup-success').hidden,
			};
		});

		expect(seen.layer).toEqual([LEAD]);
		expect(seen.successHidden).toBe(false);
	});

	test('pressing Enter in a field submits too', async ({ page }) => {
		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');
		await f.email.press('Enter');

		await expect(f.success).toBeVisible();
		expect(await pushes(page)).toEqual([[LEAD]]);
	});

	test('spaces around the values are ignored', async ({ page }) => {
		const f = form(page);
		await f.name.fill('  Ada  ');
		await f.email.fill('  ada@store.com  ');
		await f.submit.click();

		await expect(f.success).toBeVisible();
		expect(await pushes(page)).toEqual([[LEAD]]);
	});

	test('clears the fields and never puts what was typed into the page', async ({ page }) => {
		const f = form(page);
		const marker = '<img src=x onerror="window.__xss=1">';
		await f.name.fill(marker);
		await f.email.fill('ada@store.com');
		await f.submit.click();

		await expect(f.success).toBeVisible();
		await expect(f.name).toHaveValue('');
		await expect(f.email).toHaveValue('');
		expect(await page.evaluate(() => window.__xss)).toBeUndefined();
		expect(await page.locator('body').innerHTML()).not.toContain('onerror');
		await expect(page.locator('body')).not.toContainText('ada@store.com');
	});

	test('fixing an invalid form and resubmitting succeeds with one event', async ({ page }) => {
		const f = form(page);
		await f.submit.click();
		await expect(f.nameError).toBeVisible();

		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');
		await f.submit.click();

		await expect(f.success).toBeVisible();
		await expect(f.nameError).toBeHidden();
		await expect(f.emailError).toBeHidden();
		expect(await pushes(page)).toEqual([[LEAD]]);
	});
});

test.describe('repeat submits', () => {
	test('rapid repeat submits count as one signup', async ({ page }) => {
		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');

		await page.evaluate(() => {
			const formEl = document.getElementById('signup-form');
			const button = formEl.querySelector('button[type="submit"]');
			button.click();
			document.getElementById('name').value = 'Bob';
			document.getElementById('email').value = 'bob@store.com';
			button.click();
			formEl.requestSubmit();
		});

		expect(await pushes(page)).toEqual([[LEAD]]);
	});

	test('the button is locked with a spinner, then released', async ({ page }) => {
		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');

		const locked = await page.evaluate(() => {
			const button = document.querySelector('#signup-form button[type="submit"]');
			button.click();
			return { disabled: button.disabled, loading: button.classList.contains('is-loading') };
		});
		expect(locked).toEqual({ disabled: true, loading: true });

		await expect(f.submit).toBeEnabled();
		await expect(f.submit).not.toHaveClass(/is-loading/);
	});

	test('an empty submit after a signup shows errors again and hides the success message', async ({
		page,
	}) => {
		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');
		await f.submit.click();
		await expect(f.success).toBeVisible();

		await f.submit.click();

		await expect(f.nameError).toBeVisible();
		await expect(f.emailError).toBeVisible();
		await expect(f.success).toBeHidden();
		expect(await pushes(page)).toEqual([[LEAD]]);
	});

	test('a second real signup pushes a second event', async ({ page }) => {
		const f = form(page);
		for (const [name, email] of [
			['Ada', 'ada@store.com'],
			['Bob', 'bob@store.com'],
		]) {
			await f.name.fill(name);
			await f.email.fill(email);
			await f.submit.click();
			await expect(f.success).toBeVisible();
		}

		expect(await pushes(page)).toEqual([[LEAD], [LEAD]]);
	});
});

test.describe('without JavaScript', () => {
	test('the form is hidden, so nothing can be submitted', async ({ browser }) => {
		const context = await browser.newContext({ javaScriptEnabled: false });
		const page = await context.newPage();
		await page.goto('./');

		await expect(page.locator('#signup-form')).toBeHidden();
		await context.close();
	});
});

test.describe('dataLayer set up by someone else', () => {
	test('keeps entries that were already in dataLayer', async ({ browser }) => {
		const page = await browser.newPage();
		const earlier = { event: 'page_view' };
		await spyOnDataLayer(page, [earlier]);
		await page.goto('./');

		const f = form(page);
		await f.name.fill('Ada');
		await f.email.fill('ada@store.com');
		await f.submit.click();

		await expect(f.success).toBeVisible();
		expect(await dataLayer(page)).toEqual([earlier, LEAD]);
		expect(await pushes(page)).toEqual([[LEAD]]);
		await page.close();
	});

	test('defines window.dataLayer on its own when nothing else did', async ({ browser }) => {
		const page = await browser.newPage();
		await page.goto('./');

		expect(await page.evaluate(() => Array.isArray(window.dataLayer))).toBe(true);
		expect(await dataLayer(page)).toEqual([]);
		await page.close();
	});
});
