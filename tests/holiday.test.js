import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { isHolidayOn, parseHoliday, setHoliday } from '../scripts/build-holiday.js';
import { LOCALES, PAGES, outputFile } from '../scripts/build-i18n.js';
import { loadPage } from './helpers/dom.js';
import { readRepoFile, repoFile } from './helpers/paths.js';

/**
 * Праздничное оформление включает и выключает HOLIDAY=on|off npm run build.
 * Тесты не зависят от того, включено оно сейчас или нет: проходят в обоих состояниях.
 */
const FILES = PAGES.flatMap((page) => [page, ...Object.keys(LOCALES).map((lang) => outputFile(page, lang))]);

test('праздничное оформление одинаково включено или выключено на всех страницах', () => {
    const states = Object.fromEntries(FILES.map((f) => [f, isHolidayOn(readRepoFile(f))]));
    assert.equal(new Set(Object.values(states)).size, 1,
        `страницы разошлись — запусти HOLIDAY=on|off npm run build: ${JSON.stringify(states)}`);
});

for (const page of PAGES) {
    test(`${page}: HOLIDAY=off убирает всё праздничное, HOLIDAY=on возвращает как было`, () => {
        const on = setHoliday(readRepoFile(page), true);
        const off = setHoliday(on, false);

        assert.ok(isHolidayOn(on));
        assert.match(on, /href="css\/holiday\.css"/);
        assert.match(on, /src="js\/holiday\.js"/);

        assert.ok(!isHolidayOn(off));
        assert.doesNotMatch(off, /holiday\.(css|js)"/);

        assert.ok(setHoliday(on, true) === on, 'повторное включение меняет страницу');
        assert.ok(setHoliday(off, false) === off, 'повторное выключение меняет страницу');
        assert.ok(setHoliday(off, true) === on, 'после выключения и включения страница другая');
    });
}

test('HOLIDAY: on, off или не задано; остальное — ошибка', () => {
    assert.equal(parseHoliday('on'), true);
    assert.equal(parseHoliday('off'), false);
    assert.equal(parseHoliday(undefined), null);
    assert.equal(parseHoliday(''), null);
    assert.throws(() => parseHoliday('false'), /ожидается on или off/);
    assert.throws(() => setHoliday('<html></html>', true), /нет блока/);
});

test('css/holiday.css ссылается на существующие картинки', () => {
    const refs = [...readRepoFile('css', 'holiday.css').matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]);
    assert.ok(refs.length > 0);
    for (const ref of refs) assert.ok(fs.existsSync(repoFile(path.join('css', ref))), `нет файла ${ref}`);
});

test('снег: фоновый canvas, а при prefers-reduced-motion его нет', async () => {
    for (const reduceMotion of [false, true]) {
        const page = await loadPage({ scripts: ['holiday.js'], reduceMotion });
        try {
            const canvas = page.document.getElementById('snow-canvas');
            assert.equal(Boolean(canvas), !reduceMotion);
            if (canvas) assert.equal(canvas.getAttribute('aria-hidden'), 'true');
            assert.deepEqual(page.jsErrors, []);
        } finally {
            page.close();
        }
    }
});
