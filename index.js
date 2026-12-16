// Find AI tells in a piece of text. No dependencies; runs in Node or a browser
// bundler. The list itself is ai-tells.json, the same one behind
// https://prose.is/learn/ai-words and https://prose.is/tools/ai-tells.
import data from './ai-tells.json' with { type: 'json' };

export { data };

function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// One rule per list entry: a regular expression plus what to show for it.
export const rules = [];
for (const category of data.categories) {
  for (const entry of category.entries) {
    const stem = entry.find.endsWith('*');
    const body = escape(stem ? entry.find.slice(0, -1) : entry.find).replace(/'/g, "['’]");
    rules.push({
      id: `${category.id}:${entry.label}`,
      re: new RegExp('(?<![A-Za-z])' + body + (stem ? '[A-Za-z]*' : '(?![A-Za-z])'), 'gi'),
      label: entry.label,
      category: category.id,
      instead: entry.instead,
    });
  }
}
for (const p of data.patterns) {
  rules.push({
    id: `patterns:${p.id}`,
    re: new RegExp(p.pattern, 'gi'),
    label: p.name,
    category: 'patterns',
    instead: p.instead,
  });
}

/**
 * Every tell in `text`, in order. Where two overlap, the longer one wins, so
 * "in the realm of" is reported once rather than also as "realm".
 *
 * @param {string} text
 * @returns {{start: number, end: number, match: string, label: string, category: string, instead: string}[]}
 */
export function check(text) {
  const hits = [];
  for (const rule of rules) {
    for (const m of text.matchAll(rule.re)) {
      if (m[0].length === 0) continue;
      hits.push({ start: m.index, end: m.index + m[0].length, rule });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const kept = [];
  let last = 0;
  for (const h of hits) {
    if (h.start < last) continue;
    kept.push({
      start: h.start,
      end: h.end,
      match: text.slice(h.start, h.end),
      label: h.rule.label,
      category: h.rule.category,
      instead: h.rule.instead,
    });
    last = h.end;
  }
  return kept;
}
