// YAML comparison. Both documents are parsed with the vendored YAML parser (window.YAML), then compared
// with the same path-based diff and line view as JSON Compare. Key order never counts as a difference.

import { diffJson, canonicalLines, lineDiff, summarize, formatReport } from './json-compare.js';

export { diffJson, canonicalLines, lineDiff, summarize };

// Parses both texts. Returns { left, right } values, or { error, side, line, snippet, hint } if either is not valid YAML.
export function parseYamlPair(leftText, rightText) {
  const parse = (text, side) => {
    try {
      return { value: window.YAML.parse(text) };
    } catch (err) {
      const line = err.linePos?.[0]?.line;
      const snippet = line ? text.split('\n')[line - 1]?.trim() : '';
      return {
        error: (err.message || 'Invalid YAML').split('\n')[0],
        side,
        line,
        snippet,
        hint: '',
      };
    }
  };
  const l = parse(leftText, 'left');
  if (l.error) return l;
  const r = parse(rightText, 'right');
  if (r.error) return r;
  return { left: l.value, right: r.value };
}

// Plain-text report, with the wording changed from JSON to YAML
export function formatYamlReport(diffs) {
  return formatReport(diffs)
    .replace('JSON Compare report', 'YAML Compare report')
    .replace('JSON Compare: the two documents are identical.', 'YAML Compare: the two documents are identical.');
}
