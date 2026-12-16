import { test, expect } from '@playwright/test';

const LEAD = { event: 'generate_lead', plan: 'starter' };

const dataLayer = (page) => page.evaluate(() => window.dataLayer);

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

async function fill(page, name, email) {
	const f = form(page);
	await f.name.fill(name);
	await f.email.fill(email);
	return f;
}

test.beforeEach(async ({ page }) => {
	await page.goto('./');
});

test.describe('invalid form', () => {
	test('empty form shows an error next to each field', async ({ page }) => {
		const f = form(page);
		await f.submit.click();

		await expect(f.nameError).toHaveText('Please enter your name.');
		await expect(f.emailError).toHaveText('Please enter your email.');
		await expect(page.locator('.field', { has: f.name })).toContainText(
			'Please enter your name.',
		);
		await expect(page.locator('.field', { has: f.email })).toContainText(
			'Please enter your email.',
		);
		await expect(f.success).toBeHidden();
		expect(await dataLayer(page)).toEqual([]);
	});

	test('empty name with a valid email shows only the name error', async ({ page }) => {
		const f = await fill(page, '', 'ada@store.com');
		await f.submit.click();

		await expect(f.nameError).toBeVisible();
		await expect(f.emailError).toBeHidden();
		await expect(f.success).toBeHidden();
		expect(await dataLayer(page)).toEqual([]);
	});

	test('a name of only spaces counts as empty', async ({ page }) => {
		const f = await fill(page, '   ', 'ada@store.com');
		await f.submit.click();

		await expect(f.nameError).toBeVisible();
		expect(await dataLayer(page)).toEqual([]);
	});

	for (const email of ['abc', 'ada@', '@store.com', 'ada@store', 'ada @store.com']) {
		test(`invalid email "${email}" shows only the email error`, async ({ page }) => {
			const f = await fill(page, 'Ada', email);
			await f.submit.click();

			await expect(f.emailError).toHaveText(
				'Please enter a valid email, like you@store.com.',
			);
			await expect(f.nameError).toBeHidden();
			await expect(f.success).toBeHidden();
			expect(await dataLayer(page)).toEqual([]);
		});
	}

	test('an error goes away once the field is fixed', async ({ page }) => {
		const f = form(page);
		await f.submit.click();
		await expect(f.nameError).toBeVisible();

		await f.name.fill('Ada');

		await expect(f.nameError).toBeHidden();
		await expect(f.emailError).toBeVisible();
	});
});

test.describe('valid form', () => {
	test('shows the success message and no errors', async ({ page }) => {
		const f = await fill(page, 'Ada Lovelace', 'ada@store.com');
		await f.submit.click();

		await expect(f.success).toBeVisible();
		await expect(f.nameError).toBeHidden();
		await expect(f.emailError).toBeHidden();
	});

	test('does not reload the page', async ({ page }) => {
		const url = page.url();
		await page.evaluate(() => {
			window.__sameDocument = true;
		});

		const f = await fill(page, 'Ada Lovelace', 'ada@store.com');
		await f.submit.click();
		await expect(f.success).toBeVisible();

		expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
		expect(page.url()).toBe(url);
	});

	test('pushes generate_lead with plan starter, once', async ({ page }) => {
		const f = await fill(page, 'Ada Lovelace', 'ada@store.com');
		await f.submit.click();
		await expect(f.success).toBeVisible();

		expect(await dataLayer(page)).toEqual([LEAD]);
	});

	test('submitting twice in a row counts once', async ({ page }) => {
		await fill(page, 'Ada Lovelace', 'ada@store.com');

		const submit = '#signup-form button[type="submit"]';
		const locked = await page.evaluate((selector) => {
			const button = document.querySelector(selector);
			button.click();
			document.getElementById('name').value = 'Bob';
			document.getElementById('email').value = 'bob@store.com';
			button.click();
			return button.disabled;
		}, submit);

		expect(locked).toBe(true);
		expect(await dataLayer(page)).toEqual([LEAD]);
		await expect(page.locator(submit)).toBeEnabled();
	});

	test('the same email again does not count a second time', async ({ page }) => {
		const f = await fill(page, 'Ada Lovelace', 'ada@store.com');
		await f.submit.click();
		await expect(f.success).toContainText('signed up for the Starter plan');
		await expect(f.submit).toBeEnabled();

		await fill(page, 'Ada', ' ADA@store.com ');
		await f.submit.click();

		await expect(f.success).toHaveText('You are already signed up with this email.');
		expect(await dataLayer(page)).toEqual([LEAD]);
	});

	test('a different email counts as a new signup', async ({ page }) => {
		const f = await fill(page, 'Ada Lovelace', 'ada@store.com');
		await f.submit.click();
		await expect(f.success).toBeVisible();
		await expect(f.submit).toBeEnabled();

		await fill(page, 'Bob', 'bob@store.com');
		await f.submit.click();

		await expect(f.success).toContainText('signed up for the Starter plan');
		expect(await dataLayer(page)).toEqual([LEAD, LEAD]);
	});
});
