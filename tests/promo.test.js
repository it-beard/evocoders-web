import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, parseStatic } from './helpers/dom.js';

/**
 * Акции со сроком: блок с data-until="ГГГГ-ММ-ДД" js/main.js убирает, когда день закончился.
 * Плашку можно спокойно удалить со страницы — тесты останутся зелёными.
 */
const MONTHS = {
    'index.html': ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    'be/index.html': ['студзеня', 'лютага', 'сакавіка', 'красавіка', 'мая', 'чэрвеня',
        'ліпеня', 'жніўня', 'верасня', 'кастрычніка', 'лістапада', 'снежня']
};

for (const [file, months] of Object.entries(MONTHS)) {
    test(`${file}: дата в тексте акции совпадает с data-until`, () => {
        for (const el of parseStatic(file).querySelectorAll('[data-until]')) {
            assert.match(el.dataset.until, /^\d{4}-\d{2}-\d{2}$/);
            const [, month, day] = el.dataset.until.split('-').map(Number);
            const text = el.textContent.replace(/\s+/g, ' ');
            assert.ok(text.includes(`${day} ${months[month - 1]}`), `data-until=${el.dataset.until}, а в тексте: ${text}`);
        }
    });

    test(`${file}: скидки первого периода не меняют цены продления`, () => {
        const doc = parseStatic(file);
        const cards = [...doc.querySelectorAll('.price-card')];
        assert.equal(cards.length, 2);
        assert.match(doc.querySelector('.cta-promo').textContent, /Tribute (сразу откроет|адразу адкрые)/);
        for (const selector of ['.header-buy-price', '.hero-stat-num']) {
            assert.equal(doc.querySelector(selector + '.promo-only').textContent, '€9,80');
            assert.equal(doc.querySelector(selector + '.regular-only').textContent, '€14');
        }
        for (const [i, plan, cents, percent] of [[0, 'month', 1400, 30], [1, 'year', 14000, 20]]) {
            const price = (selector) => cards[i].querySelector(selector).textContent;
            const regular = '€' + cents / 100;
            const first = '€' + (cents * (100 - percent) / 10000).toLocaleString('de-DE',
                { minimumFractionDigits: i === 0 ? 2 : 0 });
            assert.equal(price('.regular-only.price-num'), regular);
            assert.equal(price('.promo-only.price-num'), first);
            assert.equal(price('.promo-only.price-badge'), `−${percent}%`);
            assert.ok(price('.promo-only.price-sub').includes(regular + '/'));
            assert.ok(cards[i].querySelector(`.promo-only [data-coupon="${plan}"]`));
        }
    });

    test(`${file}: акция заканчивается в полночь 11 января по Варшаве во всех часовых поясах`, async t => {
        for (const [instant, active] of [['2027-01-10T22:59:59.999Z', true], ['2027-01-10T23:00:00Z', false]]) {
            const page = await loadPage({
                file, scripts: ['gameOfLife.js', 'main.js'],
                prepare(doc) {
                    doc.defaultView.Date.now = () => Date.parse(instant);
                }
            });
            t.after(() => page.close());
            const doc = page.document;
            assert.equal(doc.body.classList.contains('promo-active'), active);
            assert.equal(Boolean(doc.querySelector('.cta-promo:not([hidden])')), active);
            assert.equal(doc.querySelectorAll('.price-card a[href]').length, 4);
            for (const [term, id] of [['month', 's1gIy'], ['year', 's1gwU']]) {
                const card = doc.querySelector(`[data-plan="${term}"]`).closest('.price-card');
                assert.equal(card.querySelector('a.secondary').href, active
                    ? 'https://t.me/tribute/app?startapp=' + id
                    : 'https://web.tribute.tg/l/ge?utm_source=evocoders_landing&utm_medium=web&utm_content=cta_' + term);
            }
            assert.equal(doc.querySelectorAll('.promo-active .coupon-row.promo-only').length, active ? 2 : 0);
            assert.deepEqual(page.jsErrors, []);
        }
    });
}

test('акция видна весь последний день и исчезает на следующий', async () => {
    const iso = (shift) => {
        const d = new Date();
        d.setDate(d.getDate() + shift);
        return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    };
    const page = await loadPage({
        scripts: ['gameOfLife.js', 'main.js'],
        prepare: (doc) => doc.body.insertAdjacentHTML('beforeend',
            `<p id="promo-past" data-until="${iso(-1)}"></p><p id="promo-today" data-until="${iso(0)}"></p>`)
    });
    try {
        assert.equal(page.document.getElementById('promo-past'), null);
        assert.ok(page.document.getElementById('promo-today'));
        assert.deepEqual(page.jsErrors, []);
    } finally {
        page.close();
    }
});
