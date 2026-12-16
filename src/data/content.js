// Page copy and demo data for every section.
export const title = 'Versalo: Sell in 30 languages by Friday';
export const description =
	'Versalo translates your Shopify store into 30 languages in one click. Products, checkout and SEO tags included. Starter plan $19/month.';

export const nav = [
	{ href: '#features', label: 'Features' },
	{ href: '#how-it-works', label: 'How it works' },
	{ href: '#pricing', label: 'Pricing' },
	{ href: '#faq', label: 'FAQ' },
];

// The same product page in five languages, switched by the pills in the hero.
export const demo = [
	{
		code: 'EN',
		lang: 'en',
		name: 'English',
		path: 'products/stoneware-mug',
		title: 'Stoneware mug',
		text: 'Glazed by hand. Holds 350 ml. Ships in 2 days.',
		cta: 'Add to cart',
	},
	{
		code: 'DE',
		lang: 'de',
		name: 'Deutsch',
		path: 'de/products/becher-aus-steinzeug',
		title: 'Becher aus Steinzeug',
		text: 'Von Hand glasiert. Fasst 350 ml. Versand in 2 Tagen.',
		cta: 'In den Warenkorb',
	},
	{
		code: 'FR',
		lang: 'fr',
		name: 'Français',
		path: 'fr/products/tasse-en-gres',
		title: 'Tasse en grès',
		text: 'Émaillée à la main. Contient 350 ml. Expédiée sous 2 jours.',
		cta: 'Ajouter au panier',
	},
	{
		code: 'ES',
		lang: 'es',
		name: 'Español',
		path: 'es/products/taza-de-gres',
		title: 'Taza de gres',
		text: 'Esmaltada a mano. Capacidad de 350 ml. Envío en 2 días.',
		cta: 'Añadir al carrito',
	},
	{
		code: 'JA',
		lang: 'ja',
		name: '日本語',
		path: 'ja/products/stoneware-mug',
		title: 'ストーンウェアのマグカップ',
		text: '手作業で施釉。容量350ml。2日以内に発送。',
		cta: 'カートに入れる',
	},
];

export const languages = [
	['en', 'English'],
	['de', 'Deutsch'],
	['fr', 'Français'],
	['es', 'Español'],
	['it', 'Italiano'],
	['pt', 'Português'],
	['nl', 'Nederlands'],
	['sv', 'Svenska'],
	['da', 'Dansk'],
	['nb', 'Norsk'],
	['fi', 'Suomi'],
	['pl', 'Polski'],
	['cs', 'Čeština'],
	['hu', 'Magyar'],
	['ro', 'Română'],
	['bg', 'Български'],
	['hr', 'Hrvatski'],
	['el', 'Ελληνικά'],
	['tr', 'Türkçe'],
	['uk', 'Українська'],
	['ar', 'العربية'],
	['he', 'עברית'],
	['hi', 'हिन्दी'],
	['th', 'ไทย'],
	['vi', 'Tiếng Việt'],
	['id', 'Bahasa Indonesia'],
	['ja', '日本語'],
	['ko', '한국어'],
	['zh-Hans', '简体中文'],
	['zh-Hant', '繁體中文'],
];

export const benefits = [
	{
		label: 'Translate',
		mock: 'translate',
		title: 'One click, whole store',
		text: 'Pick your languages and press Translate. Products, collections, menus, checkout and emails are done in minutes, with no files to export.',
	},
	{
		label: 'Rank',
		mock: 'rank',
		title: 'Found on Google abroad',
		text: 'Every language gets its own URLs, translated meta tags and hreflang links, so shoppers in Berlin or Tokyo find you in their own search results.',
	},
	{
		label: 'Refine',
		mock: 'refine',
		title: 'Your wording, always',
		text: 'Change any translation right on the page and lock it. New products are translated as you add them, and your edits are never overwritten.',
	},
];

// Sample quotes: Versalo is fictional, so these are not real customer reviews.
export const reviews = [
	{
		quote: 'We switched on German and French on a Tuesday. The first order from Lyon came in that weekend.',
		name: 'Marta',
		store: 'Ceramics store, Lisbon',
	},
	{
		quote: 'I expected a month of spreadsheets. It took one afternoon, and most of that was reading the result.',
		name: 'Jonas',
		store: 'Furniture store, Aarhus',
	},
	{
		quote: 'Being able to edit a line and lock it is why we stayed. Our product names stay ours in every language.',
		name: 'Kenji',
		store: 'Outdoor gear store, Osaka',
	},
];

export const steps = [
	{
		title: 'Install on Monday',
		text: 'Add Versalo to your Shopify store. There is no theme code to paste and nothing to configure first.',
	},
	{
		title: 'Pick your languages',
		text: 'Choose any of the 30 and press Translate. Products, pages, menus, checkout and emails are all covered.',
	},
	{
		title: 'Go live by Friday',
		text: 'Read through the pages that matter most, fix what you want to sound different, and publish.',
	},
];

export const faq = [
	{
		q: 'Do I need to change my theme?',
		a: 'No. Versalo works with your current theme and adds a language switcher for you. You do not paste any code.',
	},
	{
		q: 'Which languages are included?',
		a: 'All 30 listed on this page, on the Starter plan. There is no charge per language.',
	},
	{
		q: 'Can I change a translation I do not like?',
		a: 'Yes. Edit any string and lock it. Later updates leave locked strings alone.',
	},
	{
		q: 'What happens when I add a new product?',
		a: 'It is translated into every language you have switched on, without you doing anything.',
	},
	{
		q: 'Can I cancel?',
		a: 'Any time. The Starter plan is $19 a month with no contract.',
	},
];
