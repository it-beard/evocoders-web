import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, parseStatic } from './helpers/dom.js';

const plans = [
    { term: 'month', slug: 'club', code: 'EVO30M' },
    { term: 'year', slug: 'annual', code: 'EVO20Y' }
];

for (const file of ['index.html', 'be/index.html']) {
    const be = file.startsWith('be/');
    test(`${file}: из шапки и первого экрана видны оба способа оплаты даже без JS`, () => {
        const doc = parseStatic(file);
        assert.equal(doc.querySelectorAll('.header-buy[href="#cta"], .hero-cta [href="#cta"]').length, 2);
        assert.ok(doc.querySelector('.hero-cta [href="#benefits"]'));
        assert.ok(doc.querySelector('#cta:not(.fade-in)'));
        assert.equal(doc.querySelectorAll('#cta .price-card a.btn[href]').length, 4);
    });

    for (const [index, { term, slug, code }] of plans.entries()) {
        test(`${file}: ${term} — код, адрес LaunchPass и ссылка Tribute относятся к одному тарифу`, () => {
            const card = parseStatic(file).querySelectorAll('.price-card')[index];
            const stripe = card.querySelector(`a[data-plan="${term}"]`);
            assert.equal(stripe.href, 'https://www.launchpass.com/evocoders/' + slug);
            assert.equal(stripe.textContent, 'Stripe');
            assert.ok(stripe.getAttribute('aria-label').endsWith('Stripe'));
            assert.equal(card.querySelector(`.promo-only [data-coupon="${term}"]`).textContent, code);
            const tribute = card.querySelector('a.secondary');
            assert.equal(tribute.href,
                'https://web.tribute.tg/l/ge?utm_source=evocoders_landing&utm_medium=web&utm_content=cta_' + term);
            assert.equal(tribute.textContent, 'Tribute');
            assert.ok(tribute.getAttribute('aria-label').endsWith('Tribute'));
        });
    }

    for (const canCopy of [true, false]) {
        test(`${file}: код ${canCopy ? 'копируется' : 'выделяется при отказе в доступе к буферу'} без перехода к оплате`, async t => {
            let copied;
            const page = await loadPage({
                file, scripts: ['gameOfLife.js', 'main.js'],
                prepare(doc) {
                    const win = doc.defaultView;
                    win.Date.now = () => Date.parse('2027-01-05T12:00Z');
                    Object.defineProperty(win.navigator, 'clipboard', { value: {
                        async writeText(value) {
                            if (!canCopy) throw new Error('denied');
                            copied = value;
                        }
                    }});
                }
            });
            t.after(() => page.close());
            const originalUrl = page.window.location.href;
            for (const [i, button] of page.document.querySelectorAll('.copy-code').entries()) {
                button.click();
                await new Promise(resolve => setImmediate(resolve));
                assert.equal(canCopy ? copied : page.window.getSelection().toString(), plans[i].code);
                assert.equal(button.textContent, canCopy
                    ? (be ? 'Скапіявана' : 'Скопировано')
                    : (be ? 'Код вылучаны' : 'Код выделен'));
                assert.equal(page.window.location.href, originalUrl);
            }
            assert.deepEqual(page.jsErrors, []);
        });
    }
}
