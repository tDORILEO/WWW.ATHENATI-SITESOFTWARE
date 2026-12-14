import test from 'node:test';
import assert from 'node:assert/strict';

let siteModule = {};
try {
  siteModule = await import('../site.js');
} catch {
  // The first RED run happens before the browser module exists.
}

test('empty names do not produce a WhatsApp URL', () => {
  assert.equal(typeof siteModule.buildWhatsAppUrl, 'function');
  assert.equal(siteModule.buildWhatsAppUrl({ name: '   ', interest: 'Automação', message: '' }), null);
});

test('contact fields become an encoded message for the approved number', () => {
  assert.equal(typeof siteModule.buildWhatsAppUrl, 'function');
  const result = siteModule.buildWhatsAppUrl({
    name: '  Tauan  ',
    interest: 'Dados e dashboards',
    message: '  Preciso organizar relatórios e indicadores.  '
  });
  const url = new URL(result);

  assert.equal(url.origin + url.pathname, 'https://wa.me/5565981294974');
  assert.equal(
    url.searchParams.get('text'),
    'Olá, Athena TI! Me chamo Tauan.\nTenho interesse em: Dados e dashboards.\n\nPreciso organizar relatórios e indicadores.'
  );
});

test('optional message does not leave an empty paragraph', () => {
  assert.equal(typeof siteModule.buildWhatsAppUrl, 'function');
  const result = siteModule.buildWhatsAppUrl({ name: 'Ana', interest: 'Sistemas e integrações', message: '  ' });
  const text = new URL(result).searchParams.get('text');

  assert.equal(text, 'Olá, Athena TI! Me chamo Ana.\nTenho interesse em: Sistemas e integrações.');
  assert.equal(text.includes('\n\n'), false);
});
