import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    buildAll, parseDictionary, readDictionary, scriptKeys, typograph, nbspMode,
    LOCALES, PAGES, SOURCE_LANG, outputFile, pageUrl, switchHref
} from '../scripts/build-i18n.js';
import { loadPage, parseStatic, click } from './helpers/dom.js';
import { readRepoFile, repoFile } from './helpers/paths.js';

/**
 * Переводы живут в i18n/<язык>.md, страницы be/* собирает scripts/build-i18n.js.
 * Эти тесты ловят три типичные ситуации:
 *  - русский текст поменяли, а перевод нет (пара «протухла», текст остался без перевода);
 *  - словарь поправили, а be/*.html не пересобрали;
 *  - в переводе потеряли тег, подстановку или форму числа.
 */
const { files, reports } = buildAll();
const LANGS = Object.keys(LOCALES);
const squash = (s) => s.replace(/\s+/g, ' ').trim();

for (const [lang, report] of Object.entries(reports)) {
    const dict = LOCALES[lang].dictionary;

    test(`${dict}: разбирается без ошибок`, () => {
        assert.deepEqual(report.errors, []);
    });

    test(`${dict}: у каждого русского текста есть перевод`, () => {
        const list = report.missing.map((m) => `  ${m.where}: «${m.ru}»`).join('\n');
        assert.equal(report.missing.length, 0,
            `тексты без перевода — заготовки печатает «npm run build:i18n -- --todo»:\n${list}`);
    });

    test(`${dict}: нет пар, которых уже нет на страницах`, () => {
        const list = report.unused.map((e) => `  строка ${e.line}: «${e.ru}»`).join('\n');
        assert.equal(report.unused.length, 0,
            `русский текст поменялся — поправь строку ru: и перевод под ней:\n${list}`);
    });
}

for (const f of files) {
    test(`${f.file} собран из текущих исходников`, () => {
        assert.ok(fs.existsSync(repoFile(f.file)), `${f.file} нет — запусти npm run build:i18n`);
        // assert.equal на 70 КБ HTML печатает нечитаемый дифф — хватит факта
        assert.ok(readRepoFile(f.file) === f.html,
            `${f.file} отстал от ${f.page} или словаря — запусти npm run build:i18n`);
    });
}

test('t() в скриптах вызывается только со строкой — иначе генератор не найдёт ключ', () => {
    for (const file of fs.readdirSync(repoFile('js')).filter((f) => f.endsWith('.js'))) {
        assert.equal(scriptKeys(file).dynamicCalls, 0, `js/${file}: t() вызвана не со строковым литералом`);
    }
});

/* ───────────── адреса: lang, canonical, hreflang, переключатель ───────────── */

const VERSIONS = [SOURCE_LANG, ...LANGS];

for (const page of PAGES) {
    for (const lang of VERSIONS) {
        const file = outputFile(page, lang);
        const doc = parseStatic(file);

        test(`${file}: lang и canonical указывают на эту версию`, () => {
            assert.equal(doc.documentElement.lang, lang);
            assert.equal(doc.querySelector('link[rel="canonical"]').getAttribute('href'), pageUrl(page, lang));
            const ogUrl = doc.querySelector('meta[property="og:url"]');
            if (ogUrl) assert.equal(ogUrl.getAttribute('content'), pageUrl(page, lang));
            const ogLocale = doc.querySelector('meta[property="og:locale"]');
            if (ogLocale && lang !== SOURCE_LANG) assert.equal(ogLocale.getAttribute('content'), LOCALES[lang].ogLocale);
        });

        test(`${file}: hreflang перечисляет все языковые версии`, () => {
            const alternates = Object.fromEntries([...doc.querySelectorAll('link[rel="alternate"][hreflang]')]
                .map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]));
            const expected = Object.fromEntries(VERSIONS.map((l) => [l, pageUrl(page, l)]));
            expected['x-default'] = pageUrl(page, SOURCE_LANG);
            assert.deepEqual(alternates, expected);
        });

        test(`${file}: переключатели языка ведут на эту же страницу`, () => {
            // два экземпляра: в шапке (компьютер) и в начале hero (телефон)
            const switchers = [...doc.querySelectorAll('.lang-switch')];
            assert.equal(switchers.length, 2, 'ожидали переключатель в шапке и в hero');
            for (const nav of switchers) {
                const codes = [...nav.querySelectorAll('a[hreflang]')].map((a) => a.getAttribute('hreflang'));
                assert.deepEqual(codes.sort(), [...VERSIONS].sort());
            }
            for (const a of doc.querySelectorAll('.lang-switch a[hreflang]')) {
                const target = a.getAttribute('hreflang');
                assert.equal(a.getAttribute('href'), switchHref(page, lang, target), `ссылка на ${target}`);
                assert.equal(a.getAttribute('aria-current') === 'page', target === lang, `aria-current у ${target}`);
                assert.equal(a.getAttribute('translate'), 'no', 'названия языков не переводятся');
            }
        });
    }
}

/* ───────────── то, что рисует JS ───────────── */

for (const lang of LANGS) {
    const tr = new Map(readDictionary(lang).entries.map((e) => [e.ru, e.tr]));
    const translate = (ru) => tr.get(squash(ru)) || ru;

    test(`${lang}/index.html: архив, сводка и бейдж в браузере — на ${lang}`, async () => {
        const ru = await loadPage({ scripts: ['archive.js'] });
        const page = await loadPage({ file: outputFile('index.html', lang), scripts: ['archive.js'] });
        const staticDoc = parseStatic(outputFile('index.html', lang));
        const labels = (p) => [...p.document.querySelectorAll('.archive-tab-label')].map((e) => e.textContent.trim());
        const text = (doc, id) => squash(doc.getElementById(id).textContent);
        try {
            assert.deepEqual(page.jsErrors, []);
            assert.deepEqual(labels(page), labels(ru).map(translate), 'подписи вкладок не переведены');
            for (const id of ['archive-summary', 'hero-latest-text']) {
                assert.equal(text(page.document, id), text(staticDoc, id), `#${id}: статика разошлась со скриптом`);
            }
            assert.notEqual(text(page.document, 'archive-summary'), text(ru.document, 'archive-summary'),
                'сводка архива осталась русской');
            assert.doesNotMatch(text(page.document, 'hero-latest-text'), /Созвон/, 'бейдж остался русским');
        } finally {
            ru.close();
            page.close();
        }
    });

    test(`${lang}/index.html: Battle City говорит на ${lang}`, async () => {
        const page = await loadPage({
            file: outputFile('index.html', lang),
            scripts: ['battleCitySounds.js', 'battleCity.js', 'battleCityLauncher.js']
        });
        try {
            click(page.window, page.document.querySelector('.battle-city'));
            const help = page.document.querySelector('.bc-help');
            assert.ok(help, 'игра не запустилась');
            assert.equal(help.textContent,
                translate('WASD/Стрелки — движение, ПРОБЕЛ — огонь, P — пауза, R — рестарт (на паузе)'));
            assert.deepEqual(page.jsErrors, []);
            click(page.window, page.document.getElementById('battle-city-close'));
        } finally {
            page.close();
        }
    });
}

/* ───────────── сам генератор ───────────── */

test('словарь: многострочные пары, комментарии и понятные ошибки с номером строки', () => {
    const md = [
        '# Загаловак',            // 1
        '<!-- каментар',          // 2
        'ru: не пара -->',        // 3
        'ru: Первая',             // 4
        '    строка',             // 5
        'be: Першы',              // 6
        '    радок',              // 7
        '',                       // 8
        'be: сірата',             // 9
        'просто текст'            // 10
    ].join('\n');
    const { entries, errors } = parseDictionary(md, 'be', 'x.md');
    assert.deepEqual(entries.map((e) => [e.ru, e.tr]), [['Первая строка', 'Першы радок']]);
    assert.equal(errors.length, 2);
    assert.match(errors[0], /^x\.md:9:/);
    assert.match(errors[1], /^x\.md:10:/);
});

test('словарь: перевод обязан сохранить теги, подстановки и число форм', () => {
    const check = (ru, be) => parseDictionary(`ru: ${ru}\nbe: ${be}\n`, 'be').errors;
    assert.deepEqual(check('Напиши <a>нам</a>', 'Напішы <a>нам</a>'), []);
    assert.equal(check('Напиши <a>нам</a>', 'Напішы нам').length, 1);
    assert.equal(check('УРОВЕНЬ {n}', 'УЗРОВЕНЬ').length, 1);
    assert.equal(check('УРОВЕНЬ {n}', 'УЗРОВЕНЬ {m}').length, 1);
    assert.equal(check('запись | записи | записей', 'запіс | запісаў').length, 1);
    assert.equal(check('Вступить', 'Далучыцца\nru: Вступить\nbe: Уступіць').length, 1, 'дубль не заметили');
});

test('типограф: неразрывные пробелы — по образцу оригинала', () => {
    const nb = (s) => s.replace(/~/g, '\u00a0');
    assert.equal(nbspMode('Закрытый клуб об ИИ'), 'none');
    assert.equal(nbspMode(nb('[~ЧТО~ДАЁТ~КЛУБ?~]')), 'all');
    assert.equal(nbspMode(nb('код в~паре с~ИИ')), 'auto');

    assert.equal(typograph('пра ШІ ў праграмаванні', 'none'), 'пра ШІ ў праграмаванні');
    assert.equal(typograph('[ ШТО ДАЕ КЛУБ? ]', 'all'), nb('[~ШТО~ДАЕ~КЛУБ?~]'));
    assert.equal(typograph('клуб у Мінску — і ўсё', 'auto'), nb('клуб у~Мінску~— і~ўсё'));
    assert.equal(typograph('600+ інжынераў, а не боты', 'auto'), nb('600+~інжынераў, а~не боты'));
});
