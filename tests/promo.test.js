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
