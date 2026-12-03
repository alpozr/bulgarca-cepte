import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { alphabet, grammar, verbs, words } from '../src/content.ts';
import { buildSentence, conjugation, modes, objects, subjects } from '../src/builder.ts';

const examples = subjects.flatMap(subject => Object.keys(conjugation).flatMap(verb =>
  objects.flatMap(object => modes.map(mode => buildSentence({ subject, verb, object, mode })))));
const phrases = new Set([
  ...alphabet.map(([letter]) => letter),
  ...[...verbs, ...words].map(item => item.bg),
  ...grammar.map(item => item.example),
  ...examples,
]);
const names = { й:'и кратко', ь:'ер малък', ъ:'ер голям' };
const directory = new URL('../public/audio/', import.meta.url);
await mkdir(directory, { recursive:true });
const model = process.argv[2];
if (!model) throw new Error('Provide the path to bg_BG-dimitar-medium.onnx');
const clips = [...phrases].map(phrase => ({
  phrase,
  id: createHash('sha256').update('piper-dimitar-v1:').update(phrase).digest('hex').slice(0, 12),
  text: names[phrase] ?? phrase,
}));
execFileSync(process.env.BULGARCA_PYTHON ?? 'python3', [
  fileURLToPath(new URL('./synthesize-audio.py', import.meta.url)), model, fileURLToPath(directory),
], { input:JSON.stringify(clips), stdio:['pipe', 'inherit', 'inherit'] });

const map = Object.fromEntries(clips.map(({ phrase, id }) => [phrase, id]));
await writeFile(new URL('../src/audio-map.ts', import.meta.url),
  'export const audioFiles: Record<string, string> = ' + JSON.stringify(map, null, 2) + ';\n');
const currentFiles = new Set(clips.map(({ id }) => id + '.mp3'));
for (const filename of await readdir(directory)) {
  if (/^[0-9a-f]{12}\.mp3$/.test(filename) && !currentFiles.has(filename)) {
    await unlink(new URL(filename, directory));
  }
}
