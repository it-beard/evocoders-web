import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPage } from './helpers/dom.js';

const month = 'https://www.launchpass.com/test-club/monthly';
const year = 'https://launchpass.com/test-club/annual/';
const both = 'https://www.launchpass.com/test-club';

for (const file of ['index.html', 'be/index.html']) {
    async function checkout(t, offers) {
        const page = await loadPage({
            file, scripts: ['gameOfLife.js', 'main.js'],
            prepare(doc) {
                if (!offers) return; // Check the actual configuration when no fixture is supplied.
                for (const link of doc.querySelectorAll('.checkout-offers a')) {
                    link.dataset.offer = offers[link.dataset.plan] || '';
                }
            }
        });
        t.after(() => page.close());
        assert.deepEqual(page.jsErrors, []);
        const doc = page.document;
        const links = [...doc.querySelectorAll('.price-card a')];
        assert.deepEqual(links.map(a => a.href), ['month', 'year'].map(plan =>
            'https://web.tribute.tg/l/ge?utm_source=evocoders_landing&utm_medium=web&utm_content=cta_' + plan));
        return doc;
    }

    test(`${file}: опубликованные ссылки LaunchPass валидны и не дублируют тарифы`, async t => {
        const doc = await checkout(t);
        const configured = [...doc.querySelectorAll('.checkout-offers a')].filter(a => a.dataset.offer);
        for (const a of configured) {
            assert.equal(a.href, a.dataset.offer);
            assert.equal(a.hidden, false);
        }
        assert.equal(new Set(configured.map(a => a.hostname.replace(/^www\./, '') + a.pathname.replace(/\/$/, ''))).size,
            configured.length, 'для общей страницы используй только both');
        if (configured.some(a => a.dataset.plan === 'both')) assert.equal(configured.length, 1);
        assert.equal(doc.querySelector('.checkout-alt').hidden, configured.length === 0);
    });

    test(`${file}: пустые и посторонние ссылки оставляют прямой переход в Tribute`, async t => {
        for (const offers of [{}, {
            month: 'https://launchpass.com.example.org/test-club/monthly',
            year: 'http://launchpass.com/test-club/annual',
            both: 'javascript:alert(1)'
        }]) {
            const doc = await checkout(t, offers);
            assert.ok(doc.querySelector('.checkout-alt').hidden);
            assert.equal(doc.querySelectorAll('.checkout-offers a[href]').length, 0);
            assert.equal(doc.querySelectorAll('a[href^="https://web.tribute.tg/l/ge?"]').length, 4);
            assert.equal(doc.querySelector('.header-buy').target, '_blank');
        }
    });

    for (const offers of [{ month, year }, { both }, { year }]) {
        test(`${file}: доступны только настроенные планы ${Object.keys(offers)}`, async t => {
            const doc = await checkout(t, offers);
            assert.equal(doc.querySelector('.checkout-alt').hidden, false);
            const links = [...doc.querySelectorAll('.checkout-offers a:not([hidden])')];
            assert.deepEqual(Object.fromEntries(links.map(a => [a.dataset.plan, a.href])), offers);
            assert.equal(doc.querySelectorAll('.checkout-offers a[hidden][href]').length, 0);
            assert.equal(doc.querySelectorAll('.header-buy[href="#cta"]:not([target]), .hero-cta [href="#cta"]').length, 2);
            assert.ok(doc.querySelector('.hero-cta [href="#benefits"]'));
            assert.match(doc.querySelector('.checkout-alt summary').textContent, file === 'index.html'
                ? /Оплатить через Stripe/ : /Аплаціць праз Stripe/);
        });
    }
}
