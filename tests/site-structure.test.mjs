import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const visibleText = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

test('entry point references local assets that exist', () => {
  const localAssets = [...html.matchAll(/(?:href|src)="(?!https?:|#)([^"?]+)"/g)]
    .map(([, asset]) => new URL(`../${asset}`, import.meta.url));

  assert.ok(localAssets.length >= 2, 'expected logo and stylesheet assets');
  for (const asset of localAssets) {
    assert.equal(existsSync(asset), true, `missing local asset: ${asset.pathname}`);
  }
});

test('page exposes the approved navigation landmarks', () => {
  for (const id of ['especialidades', 'metodo', 'sobre', 'contato']) {
    assert.match(html, new RegExp(`id="${id}"`), `missing #${id}`);
    assert.match(html, new RegExp(`href="#${id}"`), `missing navigation to #${id}`);
  }
  assert.match(html, /<main\b/);
  assert.match(visibleText, /Transformo processos manuais em sistemas que trabalham por você\./);
  assert.match(visibleText, /Tauan Dorileo/);
});

test('contact dialog exposes labelled form controls', () => {
  assert.match(html, /<dialog[^>]+id="contactDialog"/);
  for (const id of ['name', 'interest', 'message']) {
    assert.match(html, new RegExp(`<label[^>]+for="${id}"`));
    assert.match(html, new RegExp(`<(?:input|select|textarea)[^>]+id="${id}"`));
  }
});

test('browser behavior is loaded as a module and menu state is announced', () => {
  assert.match(html, /<script[^>]+type="module"[^>]+src="site\.js"/);
  assert.match(html, /id="menuToggle"[^>]+aria-expanded="false"[^>]+aria-controls="mobileMenu"/);
  assert.match(html, /id="closeDialog"[^>]*>Fechar<\/button>/);
});
