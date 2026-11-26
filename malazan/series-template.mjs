import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('./engine.template.html', import.meta.url), 'utf8');
const [markup, script] = source.split('<script>');

// The book builder fills the remaining volume and image slots.
export function seriesTemplate(settings, worldNotes) {
  const token = /__([A-Z_]+)__/g;
  const head = markup.replace(token, (slot, name) => {
    if (!(name in settings)) return slot;
    if (name === 'CREST') return settings[name];
    return settings[name].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  });
  const body = script.replace(/"__([A-Z_]+)__"/g, (slot, name) =>
    name in settings ? JSON.stringify(settings[name]).replaceAll('<', '\\u003c') : slot
  ).replace('/*__WORLD_NOTES__*/', () => worldNotes.trimEnd());
  return head+'<script>'+body;
}
