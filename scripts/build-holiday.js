#!/usr/bin/env node
/**
 * Включает и выключает праздничное оформление (css/holiday.css + js/holiday.js).
 *
 *   HOLIDAY=on npm run build    — включить
 *   HOLIDAY=off npm run build   — выключить
 *   npm run build               — оставить как есть, просто пересобрать be/*.html
 *
 * Прод — статика без сборки на сервере, поэтому переменная действует в момент запуска:
 * скрипт заполняет или очищает блок между <!-- holiday … --> и <!-- /holiday -->
 * в русских страницах, дальше build-i18n.js переносит его в be/. Результат коммитится.
 * В выключенном состоянии страницы не загружают ни одного праздничного файла.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PAGES, ROOT } from './build-i18n.js';

const BLOCK = /(<!-- holiday:[^>]*-->)([\s\S]*?)(\n[ \t]*)(<!-- \/holiday -->)/;
const TAGS = [
    '<link rel="stylesheet" href="css/holiday.css">',
    '<script src="js/holiday.js" defer></script>'
];

/** 'on' / 'off' → true / false, не задано → null (не менять). */
export function parseHoliday(value) {
    if (value === undefined || value === '') return null;
    if (value === 'on') return true;
    if (value === 'off') return false;
    throw new Error(`HOLIDAY=${value}: ожидается on или off`);
}

function findBlock(html) {
    const match = html.match(BLOCK);
    if (!match) throw new Error('нет блока <!-- holiday: … --> … <!-- /holiday -->');
    return match;
}

export const isHolidayOn = (html) => findBlock(html)[2].trim() !== '';

export function setHoliday(html, on) {
    findBlock(html);
    return html.replace(BLOCK, (_, open, body, indent, close) =>
        open + (on ? TAGS.map((tag) => indent + tag).join('') : '') + indent + close);
}

function main() {
    const on = parseHoliday(process.env.HOLIDAY);
    // сначала готовим все страницы, потом пишем: ошибка в одной не оставит их в разном состоянии
    const pages = PAGES.map((page) => {
        const file = path.join(ROOT, page);
        const html = fs.readFileSync(file, 'utf8');
        return { page, file, html, next: on === null ? html : setHoliday(html, on) };
    });
    for (const { page, file, html, next } of pages) {
        if (next !== html) fs.writeFileSync(file, next);
        console.log(`✓ ${page}: праздничное оформление ${isHolidayOn(next) ? 'включено' : 'выключено'}`);
    }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        main();
    } catch (err) {
        console.error(`✗ ${err.message}`);
        process.exit(1);
    }
}
