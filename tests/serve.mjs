import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = '/versalo/';
const PORT = 4173;
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.woff2': 'font/woff2',
	'.txt': 'text/plain; charset=utf-8',
};

function resolve(url) {
	const { pathname } = new URL(url, 'http://localhost');
	if (!pathname.startsWith(BASE)) return null;
	let rel = decodeURIComponent(pathname.slice(BASE.length));
	if (rel === '' || rel.endsWith('/')) rel += 'index.html';
	const file = normalize(join(root, rel));
	return file.startsWith(root) ? file : null;
}

createServer(async (req, res) => {
	try {
		const file = resolve(req.url);
		if (!file) {
			res.writeHead(404).end('Not found');
			return;
		}
		const body = await readFile(file);
		res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
		res.end(body);
	} catch {
		res.writeHead(404).end('Not found');
	}
}).listen(PORT, '127.0.0.1', () => {
	console.log(`Serving dist/ at http://127.0.0.1:${PORT}${BASE}`);
});
