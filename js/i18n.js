/**
 * Перевод текстов, которые рисует JS: вкладки и сводка архива, логотип, Battle City.
 *
 * На русских страницах словаря нет — t() возвращает строку как есть.
 * На локализованных (be/…) словарь window.EVO_I18N вшивает scripts/build-i18n.js
 * из i18n/<язык>.md. Ключ — сам русский текст, поэтому t() вызываем только
 * со строковым литералом в одинарных кавычках: t('Воркшопы'), а не t(label) —
 * иначе генератор не увидит строку и не положит её перевод в страницу.
 *
 *   t('УРОВЕНЬ {n}', { n: 3 })                   — подстановки в фигурных скобках
 *   plural(5, t('воркшоп | воркшопа | воркшопов')) — формы числа через «|» (см. archive.js)
 */
window.t = function (ru, vars) {
    const dict = window.EVO_I18N;
    const key = ru.replace(/\s+/g, ' ').trim();
    const text = (dict && dict[key]) || ru;
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
};
