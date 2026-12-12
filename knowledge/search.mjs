import { guidance } from "./catalog.mjs";

const fillerWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "between", "can", "could",
  "d", "do", "does", "for", "from", "how", "i", "in", "is", "it", "ll", "m", "me", "my",
  "of", "on", "or", "our", "please", "re", "s", "should", "t", "that", "the", "their",
  "this", "to", "ve", "was", "we", "what", "when", "where", "which", "with",
  "would", "you", "your",
]);

function words(value) {
  const tokens = value.toLowerCase().match(/[a-z0-9]+/g) ?? [];

  return tokens.filter((word) => !fillerWords.has(word)).map((word) =>
    word
      .replace(/([a-z]{2,})ies$/, "$1y")
      .replace(/(ch|sh|ss|x|z)es$/, "$1")
      .replace(/([a-z]{2}[^isu])s$/, "$1"),
  );
}

const entries = guidance.map((item) => ({
  item,
  title: new Set(words(item.title)),
  tags: new Set(words(item.tags.join(" "))),
  text: new Set(words(item.text)),
}));

export function searchGuidance({ query, domain, limit = 5 }) {
  const terms = [...new Set(words(query))];

  return entries
    .filter(({ item }) => !domain || item.domain === domain)
    .map(({ item, title, tags, text }) => {
      const weights = terms.map((term) =>
        (title.has(term) ? 4 : 0) +
        (tags.has(term) ? 3 : 0) +
        (text.has(term) ? 1 : 0),
      );

      return {
        item,
        coverage: weights.filter(Boolean).length,
        score: weights.reduce((total, weight) => total + weight, 0),
      };
    })
    .filter(({ coverage }) => coverage > 0)
    .sort((a, b) =>
      b.coverage - a.coverage ||
      b.score - a.score ||
      a.item.title.localeCompare(b.item.title),
    )
    .slice(0, limit)
    .map(({ item }) => item);
}
