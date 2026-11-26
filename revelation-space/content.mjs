export const L = (en, cs = en) => ({ en, cs });
export const movement = (place, intensity, title, recap, focus, discussion, quiz) =>
  ({ place, intensity, title, recap, focus, discussion, quiz });
export const check = (prompt, answer, other, last) => ({ prompt, answers: [answer, other, last] });
export const link = (min, a, b, verb, title, note) => ({ min, title, sub: note, chain: [{ id: a }, { arrow: verb }, { id: b }] });
export const term = (min, title, text) => ({ min, title, text, ic: 'book' });
