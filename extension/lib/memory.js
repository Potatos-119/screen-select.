// Remembers the last few selections for a while, so Translate and Brief can follow a chat or a story,
// like talking to a character in a game one line at a time.
export const MEMORY_MINUTES = 30;
export const MEMORY_SIZE = 6;
const MEMORY_MS = MEMORY_MINUTES * 60 * 1000;
// Keeps the extra context small, so requests stay quick and cheap.
const MAX_PART_LENGTH = 400;

const fresh = (entry, now) => now - entry.seen < MEMORY_MS;

export function rememberEntry(memory, entry, now = Date.now()) {
  const { id, text, translation, turns } = entry;
  if (!text?.trim()) return memory.filter((saved) => fresh(saved, now));
  const others = memory.filter((saved) => saved.id !== id && fresh(saved, now));
  return [{ id, text, translation, turns, seen: now }, ...others].slice(0, MEMORY_SIZE);
}

// Oldest first, and never the selection being worked on now.
export function recentContext(memory, text, now = Date.now()) {
  const current = text?.trim();
  return memory
    .filter((saved) => fresh(saved, now) && saved.text?.trim() !== current)
    .slice(0, MEMORY_SIZE)
    .reverse();
}

function shorten(text) {
  const clean = String(text ?? '').trim();
  return clean.length > MAX_PART_LENGTH ? `${clean.slice(0, MAX_PART_LENGTH)}…` : clean;
}

export function earlierBlock(earlier) {
  if (!earlier?.length) return '';
  const parts = earlier.map((entry) => {
    const lines = [`Selected: ${shorten(entry.text)}`];
    if (entry.translation) lines.push(`Translated: ${shorten(entry.translation)}`);
    for (const turn of entry.turns ?? []) {
      if (turn.question) lines.push(`Asked: ${shorten(turn.question)}`);
      if (turn.answer) lines.push(`Answered: ${shorten(turn.answer)}`);
    }
    return lines.join('\n');
  });
  return `<earlier>\n${parts.join('\n\n')}\n</earlier>`;
}
