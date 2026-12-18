#!/usr/bin/env node
/**
 * Собирает переведённые копии страниц: index.html + i18n/be.md → be/index.html.
 *
 * Русские страницы — источник правды, их по-прежнему правят руками. Переводы лежат
 * в i18n/<язык>.md парами «ru: оригинал / be: перевод». Генератор берёт страницу,
 * заменяет каждый русский текст парой из словаря и чинит всё, что зависит от адреса:
 * lang, canonical, og:url, og:locale, относительные пути, переключатель языка.
 *
 *   npm run build:i18n            — пересобрать be/*.html
 *   npm run build:i18n -- --todo  — напечатать заготовки для текстов без перевода
 *
 * Тексты, которые рисует JS (архив, логотип, игра), переводятся в браузере через t()
 * из js/i18n.js: нужные странице пары вшиваются в неё как window.EVO_I18N.
 *
 * Как генератор режет страницу на фразы (это же видно в i18n/be.md):
 *  - элемент, где русский текст перемежается тегами с русским текстом, — одна фраза
 *    вместе с тегами; теги в словаре пишутся без атрибутов (<a>, <strong>), атрибуты
 *    генератор возвращает сам по порядку тегов;
 *  - иначе каждый текстовый кусок — своя фраза (иконки <i> и латиница не мешают);
 *  - alt, title, aria-label, SEO-мета и строки JSON-LD — отдельные фразы;
 *  - translate="no" и элементы, которые заполняет JS, генератор не трогает.
 * Если в словаре есть пара для элемента целиком, она важнее нарезки по умолчанию.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://evocoders.ai/';
export const SOURCE_LANG = 'ru';
export const PAGES = ['index.html', 'rules.html'];
export const LOCALES = {
    be: { ogLocale: 'be_BY', dictionary: 'i18n/be.md' }
};

/** Заполняются из js/archive.js: генератор прогоняет скрипт со словарём и берёт результат. */
const FILLED_BY_ARCHIVE = { 'archive-summary': 'innerHTML', 'hero-latest-text': 'textContent' };

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'CANVAS', 'IFRAME']);
const VOID_TAGS = new Set(['AREA', 'BR', 'HR', 'IMG', 'INPUT', 'WBR']);
const TEXT_ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];
const TEXT_META = /^(description|keywords|og:title|og:description|og:site_name|og:image:alt|twitter:title|twitter:description)$/;
const CYRILLIC = /[Ѐ-ӿ]/;
const NBSP = '\u00a0';

const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');

/** Пробелы, переносы и неразрывные пробелы сравниваем как один обычный пробел. */
export const norm = (s) => s.replace(/\s+/g, ' ').trim();

/** То же для фраз с тегами: перенос строки вокруг <br> в исходнике не должен ломать сверку. */
const normPhrase = (s) => norm(s).replace(/ ?<br> ?/g, '<br>');

/* ───────────────────────────── словарь ───────────────────────────── */

/**
 * Формат i18n/<язык>.md:
 *   ru: русский оригинал        ← одна или несколько строк подряд
 *   be: перевод                 ← одна или несколько строк подряд
 *   (пустая строка между парами)
 * Строки с «#» — заголовки для ориентира, <!-- … --> — комментарии; оба игнорируются.
 */
export function parseDictionary(text, lang, file = `i18n/${lang}.md`) {
    const entries = [];
    const errors = [];
    // комментарии вырезаем, сохраняя переносы, чтобы номера строк в ошибках не съехали
    const lines = text.replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, '')).split('\n');
    const marker = new RegExp(`^(${SOURCE_LANG}|${lang}):(.*)$`);
    let entry = null;
    let field = null;

    lines.forEach((raw, i) => {
        const line = raw.trim();
        const at = `${file}:${i + 1}`;
        if (!line) { field = null; return; }
        if (line.startsWith('#')) { field = null; return; }

        const m = line.match(marker);
        if (m && m[1] === SOURCE_LANG) {
            entry = { ru: m[2], tr: null, line: i + 1 };
            entries.push(entry);
            field = 'ru';
        } else if (m) {
            if (!entry || entry.tr !== null) {
                errors.push(`${at}: радок «${lang}:» без «${SOURCE_LANG}:» над ім`);
                field = null;
                return;
            }
            entry.tr = m[2];
            field = 'tr';
        } else if (field) {
            entry[field] += ' ' + line;
        } else {
            errors.push(`${at}: незразумелы радок — пачні яго з «${SOURCE_LANG}:» або «${lang}:»: ${line.slice(0, 60)}`);
        }
    });

    const seen = new Map();
    for (const e of entries) {
        e.ru = normPhrase(e.ru);
        e.tr = e.tr === null ? '' : normPhrase(e.tr);
        if (!e.ru) errors.push(`${file}:${e.line}: пусты «${SOURCE_LANG}:»`);
        if (seen.has(e.ru)) errors.push(`${file}:${e.line}: гэты тэкст ужо ёсць у радку ${seen.get(e.ru)} — пакінь адзін`);
        else seen.set(e.ru, e.line);
        errors.push(...checkShape(e).map((msg) => `${file}:${e.line}: ${msg}`));
    }
    return { entries, errors };
}

const tagsOf = (s) => [...s.matchAll(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi)].map((m) => m[0].replace(/\s.*?(\/?>)$/, '$1').toLowerCase());
const placeholdersOf = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

/** Перевод обязан сохранить теги, подстановки и число форм — иначе код подставит его криво. */
function checkShape({ ru, tr }) {
    if (!tr) return [];
    const problems = [];
    if (tagsOf(ru).join(' ') !== tagsOf(tr).join(' ')) {
        problems.push(`тэгі ў перакладзе (${tagsOf(tr).join(' ') || 'няма'}) не супадаюць з арыгіналам (${tagsOf(ru).join(' ') || 'няма'})`);
    }
    if (placeholdersOf(ru).join() !== placeholdersOf(tr).join()) {
        problems.push(`падстаноўкі ў фігурных дужках не супадаюць з арыгіналам: ${placeholdersOf(ru).join(', ')}`);
    }
    const formsRu = ru.split('|').length;
    if (formsRu > 1 && tr.split('|').length !== formsRu) {
        problems.push(`патрэбна ${formsRu} формы праз «|», а ў перакладзе ${tr.split('|').length}`);
    }
    return problems;
}

export function readDictionary(lang) {
    return parseDictionary(read(LOCALES[lang].dictionary), lang, LOCALES[lang].dictionary);
}

/* ───────────────────────────── тексты из JS ───────────────────────────── */

const T_CALL = /\bt\('((?:[^'\\\n]|\\.)*)'/g;

/** Ключи t('…') в файле. Вызовы не литералом тоже возвращаем — тест на них ругается. */
export function scriptKeys(file) {
    // примеры в комментариях — не вызовы; «//» ищем только в начале строки, чтобы не задеть https://
    const src = read('js', file).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    const keys = [...src.matchAll(T_CALL)].map((m) => norm(m[1].replace(/\\(.)/g, '$1')));
    const calls = (src.match(/\bt\(/g) || []).length;
    return { keys, dynamicCalls: calls - keys.length };
}

const pageScripts = (doc) => [...doc.querySelectorAll('script[src^="js/"]')].map((s) => s.getAttribute('src').slice(3).split(/[?#]/)[0]);

/* ───────────────────────────── перевод страницы ───────────────────────────── */

function createTranslator(entries) {
    const map = new Map(entries.filter((e) => e.tr).map((e) => [e.ru, e.tr]));
    const used = new Set();
    const missing = [];
    const errors = [];
    return {
        has: (ru) => map.has(ru),
        get(ru, where) {
            if (map.has(ru)) { used.add(ru); return map.get(ru); }
            missing.push({ ru, where });
            return null;
        },
        used, missing, errors
    };
}

const isSkipped = (el) =>
    SKIP_TAGS.has(el.tagName) || el.getAttribute('translate') === 'no' || Object.hasOwn(FILLED_BY_ARCHIVE, el.id);

function hasCyrillic(node) {
    if (node.nodeType === 3) return CYRILLIC.test(node.data);
    if (node.nodeType !== 1 || isSkipped(node)) return false;
    return [...node.childNodes].some(hasCyrillic);
}

/** Содержимое элемента так, как оно записано в словаре: теги без атрибутов, текст без &nbsp;. */
function simplify(el) {
    let out = '';
    for (const node of el.childNodes) {
        if (node.nodeType === 3) out += node.data;
        else if (node.nodeType === 1) {
            const tag = node.tagName.toLowerCase();
            out += VOID_TAGS.has(node.tagName) ? `<${tag}>` : `<${tag}>${simplify(node)}</${tag}>`;
        }
    }
    return normPhrase(out);
}

/**
 * Неразрывные пробелы в переводе — по образцу оригинала (см. nbspMode):
 *  'none' — в оригинале их нет (крупные заголовки): ничего не трогаем, пусть переносится;
 *  'all'  — в оригинале все пробелы неразрывные ([ ЗАГОЛОВКИ СЕКЦИЙ ]): перевод тоже не рвётся;
 *  'auto' — однобуквенные слова (у, і, з, а) и числа держатся за следующее слово, тире — за предыдущее.
 */
export function typograph(text, mode) {
    if (mode === 'all') return text.replace(/ +/g, NBSP);
    if (mode !== 'auto') return text;
    return text
        .replace(/(?<=^|[\s(«„"])(\p{L}|[€№$]?\d[\d.,+%/]*) +(?=\S|$)/gu, `$1${NBSP}`)
        .replace(/ +(?=[—–](\s|$))/g, NBSP);
}

export function nbspMode(original) {
    const text = original.trim();
    if (!text.includes(NBSP)) return 'none';
    return /[ \t\r\n]/.test(text) ? 'auto' : 'all';
}

function sectionOf(el) {
    if (el.closest('head')) return 'head';
    const box = el.closest('header, footer, section, .modal, #battle-city-modal');
    return box ? (box.id || box.className.split(' ')[0] || box.tagName.toLowerCase()) : 'body';
}

function translateTree(el, tr, page) {
    if (isSkipped(el) || !hasCyrillic(el)) return;
    const where = `${page} · ${sectionOf(el)}`;
    const key = simplify(el);

    if (tr.has(key)) return replaceContent(el, tr.get(key, where), tr, where);

    const directText = [...el.childNodes].some((n) => n.nodeType === 3 && CYRILLIC.test(n.data));
    const textChild = [...el.children].some(hasCyrillic);
    const hasSkipped = el.querySelector('[translate="no"], ' + Object.keys(FILLED_BY_ARCHIVE).map((id) => `#${id}`).join(', '));
    if (directText && textChild && !hasSkipped) {
        tr.get(key, where); // фраза с тегами внутри — переводится только целиком
        return;
    }

    for (const node of [...el.childNodes]) {
        if (node.nodeType === 1) translateTree(node, tr, page);
        else if (node.nodeType === 3 && CYRILLIC.test(node.data)) replaceText(node, tr, where);
    }
}

function parseFragment(doc, html) {
    const tpl = doc.createElement('template');
    tpl.innerHTML = html;
    return tpl.content;
}

function typographNodes(root, mode) {
    const walker = root.ownerDocument.createTreeWalker(root, 4 /* SHOW_TEXT */);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) n.data = typograph(n.data, mode);
}

function replaceContent(el, translated, tr, where) {
    const mode = nbspMode(el.textContent);
    const fragment = parseFragment(el.ownerDocument, translated);
    const from = [...el.querySelectorAll('*')];
    const to = [...fragment.querySelectorAll('*')];
    if (from.map((e) => e.tagName).join() !== to.map((e) => e.tagName).join()) {
        tr.errors.push(`${where}: тэгі ў перакладзе не супадаюць з арыгіналам — «${simplify(el)}»`);
        return;
    }
    // атрибуты (href, class, target…) в словаре не пишем — возвращаем их по порядку тегов
    to.forEach((node, i) => {
        for (const { name, value } of from[i].attributes) node.setAttribute(name, value);
    });
    if (!el.closest('head')) typographNodes(fragment, mode);
    el.replaceChildren(fragment);
}

function replaceText(node, tr, where) {
    const [, lead, core, trail] = node.data.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const translated = tr.get(norm(core), where);
    if (translated === null) return;
    const text = parseFragment(node.ownerDocument, translated).textContent;
    const inHead = node.parentElement && node.parentElement.closest('head');
    node.data = lead + (inHead ? text : typograph(text, nbspMode(core))) + trail;
}

function translateAttributes(doc, tr, page) {
    for (const el of doc.querySelectorAll('*')) {
        if (el.closest('[translate="no"]')) continue;
        const names = [...TEXT_ATTRS];
        if (el.tagName === 'META' && TEXT_META.test(el.getAttribute('name') || el.getAttribute('property') || '')) {
            names.push('content');
        }
        for (const name of names) {
            const value = el.getAttribute(name);
            if (!value || !CYRILLIC.test(value)) continue;
            const translated = tr.get(norm(value), `${page} · ${sectionOf(el)} [${name}]`);
            if (translated !== null) el.setAttribute(name, parseFragment(doc, translated).textContent);
        }
    }
}

function translateJsonLd(doc, tr, page) {
    const walk = (value) => {
        if (typeof value === 'string') {
            if (!CYRILLIC.test(value)) return value;
            const translated = tr.get(norm(value), `${page} · JSON-LD`);
            return translated === null ? value : parseFragment(doc, translated).textContent;
        }
        if (Array.isArray(value)) return value.map(walk);
        if (value && typeof value === 'object') {
            return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v)]));
        }
        return value;
    };
    for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
        const data = walk(JSON.parse(script.textContent));
        const json = JSON.stringify(data, null, 4).replace(/</g, '\\u003c');
        script.textContent = `\n    ${json.replace(/\n/g, '\n    ')}\n    `;
    }
}

/* ───────────────────────────── адреса ───────────────────────────── */

const pagePath = (page) => (page === 'index.html' ? '' : page);

/** Абсолютный адрес страницы на языке: https://evocoders.ai/be/rules.html */
export function pageUrl(page, lang) {
    return SITE + (lang === SOURCE_LANG ? '' : `${lang}/`) + pagePath(page);
}

/** Относительная ссылка со страницы на одном языке на ту же страницу на другом. */
export function switchHref(page, fromLang, toLang) {
    if (fromLang === toLang) return pagePath(page) || './';
    const up = fromLang === SOURCE_LANG ? '' : '../';
    const into = toLang === SOURCE_LANG ? '' : `${toLang}/`;
    return (up + into + pagePath(page)) || './';
}

export const outputFile = (page, lang) => (lang === SOURCE_LANG ? page : `${lang}/${page}`);

/** Переведённые страницы лежат в подпапке: всё, кроме ссылок на страницы сайта, — на уровень выше. */
function rewriteUrls(doc, page, lang) {
    for (const a of doc.querySelectorAll('.lang-switch a[hreflang]')) {
        const target = a.getAttribute('hreflang');
        a.setAttribute('href', switchHref(page, lang, target));
        if (target === lang) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    }
    for (const el of doc.querySelectorAll('[href], [src]')) {
        if (el.closest('.lang-switch')) continue;
        for (const attr of ['href', 'src']) {
            const value = el.getAttribute(attr);
            if (value === null || /^([a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(value)) continue;
            const file = value.split(/[?#]/)[0];
            if (!PAGES.includes(file)) el.setAttribute(attr, `../${value}`);
        }
    }
    doc.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl(page, lang));
    doc.querySelector('meta[property="og:url"]')?.setAttribute('content', pageUrl(page, lang));
    doc.querySelector('meta[property="og:locale"]')?.setAttribute('content', LOCALES[lang].ogLocale);
}

/* ───────────────────────────── сборка ───────────────────────────── */

/** Прогоняет js/archive.js со словарём и возвращает то, что он пишет в сводку и бейдж. */
function renderArchiveTexts(jsDict) {
    const ids = Object.keys(FILLED_BY_ARCHIVE);
    const dom = new JSDOM(`<!DOCTYPE html><body>${ids.map((id) => `<div id="${id}"></div>`).join('')}</body>`, {
        runScripts: 'outside-only'
    });
    const { window } = dom;
    window.EVO_I18N = jsDict;
    window.eval(read('js', 'i18n.js'));
    window.eval(read('js', 'archive.js'));
    window.document.dispatchEvent(new window.Event('DOMContentLoaded'));
    const out = Object.fromEntries(ids.map((id) => [id, window.document.getElementById(id)[FILLED_BY_ARCHIVE[id]]]));
    window.close();
    return out;
}

const banner = (lang) => `<!--
    Згенеравана scripts/build-i18n.js з ${SOURCE_LANG}-старонкі і ${LOCALES[lang].dictionary}.
    Не рэдагуй уручную: правь пераклад у ${LOCALES[lang].dictionary} і запусці «npm run build:i18n».
-->`;

function buildPage(page, lang, tr) {
    const dom = new JSDOM(read(page));
    const doc = dom.window.document;
    const scripts = pageScripts(doc);

    translateAttributes(doc, tr, page);
    translateTree(doc.head, tr, page);
    translateTree(doc.body, tr, page);
    translateJsonLd(doc, tr, page);
    rewriteUrls(doc, page, lang);
    doc.documentElement.setAttribute('lang', lang);

    // словарь для t(): только ключи из скриптов, которые эта страница подключает
    const jsDict = {};
    for (const file of scripts) {
        for (const key of scriptKeys(file).keys) {
            const translated = tr.get(key, `js/${file}`);
            if (translated !== null) jsDict[key] = translated;
        }
    }
    if (Object.keys(jsDict).length) {
        const script = doc.createElement('script');
        script.textContent = `window.EVO_I18N = ${JSON.stringify(jsDict, null, 4).replace(/</g, '\\u003c')};`;
        doc.head.append(script, doc.createTextNode('\n'));
    }

    if (Object.keys(FILLED_BY_ARCHIVE).some((id) => doc.getElementById(id))) {
        const texts = renderArchiveTexts(jsDict);
        for (const [id, prop] of Object.entries(FILLED_BY_ARCHIVE)) {
            const el = doc.getElementById(id);
            if (el) el[prop] = texts[id];
        }
    }

    const html = `<!DOCTYPE html>\n${banner(lang)}\n${doc.documentElement.outerHTML}\n`;
    dom.window.close();
    return html;
}

/**
 * Собирает все переводы в память, ничего не записывая. Отчёт по каждому языку:
 * errors — сломанный словарь, missing — русские тексты без перевода,
 * unused — пары, которые нигде не нашлись (русский текст на странице поменялся).
 */
export function buildAll() {
    const files = [];
    const reports = {};
    for (const lang of Object.keys(LOCALES)) {
        const { entries, errors } = readDictionary(lang);
        const tr = createTranslator(entries);
        for (const page of PAGES) files.push({ lang, page, file: outputFile(page, lang), html: buildPage(page, lang, tr) });

        const missing = [];
        const seen = new Set();
        for (const m of tr.missing) if (!seen.has(m.ru)) { seen.add(m.ru); missing.push(m); }
        reports[lang] = {
            errors: [...errors, ...tr.errors],
            missing,
            unused: entries.filter((e) => e.tr && !tr.used.has(e.ru)),
            untranslated: entries.filter((e) => !e.tr).map((e) => e.ru),
            total: entries.length
        };
    }
    return { files, reports };
}

/** Заготовка для словаря: тексты без перевода, сгруппированные по секциям. */
export function todoMarkdown(report, lang) {
    let out = '';
    let section = null;
    for (const { ru, where } of report.missing) {
        if (where !== section) { out += `\n## ${where}\n`; section = where; }
        out += `\n${SOURCE_LANG}: ${ru}\n${lang}: \n`;
    }
    return out;
}

function main() {
    const todo = process.argv.includes('--todo');
    const { files, reports } = buildAll();
    let failed = false;

    for (const [lang, r] of Object.entries(reports)) {
        if (todo) { process.stdout.write(todoMarkdown(r, lang)); continue; }
        for (const e of r.errors) { console.error(`✗ ${e}`); failed = true; }
        if (r.missing.length) {
            console.warn(`! ${lang}: ${r.missing.length} тэкстаў без перакладу — на старонцы застанецца руская версія.`);
            console.warn(`  Нарыхтоўкі для ${LOCALES[lang].dictionary}: npm run build:i18n -- --todo`);
        }
        for (const e of r.unused) {
            console.warn(`! ${LOCALES[lang].dictionary}:${e.line}: пара больш не сустракаецца на старонках — рускі тэкст змяніўся? «${e.ru.slice(0, 70)}»`);
        }
    }
    if (todo) return;
    if (failed) process.exit(1);

    for (const f of files) {
        fs.mkdirSync(path.dirname(path.join(ROOT, f.file)), { recursive: true });
        fs.writeFileSync(path.join(ROOT, f.file), f.html);
        console.log(`✓ ${f.file}`);
    }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
