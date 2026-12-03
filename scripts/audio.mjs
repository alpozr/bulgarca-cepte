import { mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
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
const map = {};
for (const phrase of phrases) {
  const id = createHash('sha256').update(phrase).digest('hex').slice(0, 12);
  const wav = execFileSync(process.env.BULGARCA_ESPEAK ?? 'espeak-ng',
    [...(process.env.BULGARCA_VOICE_PATH ? ['--path=' + process.env.BULGARCA_VOICE_PATH] : []),
      '-v', 'bg', '-s', '135', '--stdout', names[phrase] ?? phrase]);
  execFileSync('ffmpeg', ['-loglevel','error','-y','-i','pipe:0','-ac','1','-b:a','32k',
    new URL(id + '.mp3', directory).pathname], { input:wav });
  map[phrase] = id;
}
await writeFile(new URL('../src/audio-map.ts', import.meta.url),
  'export const audioFiles: Record<string, string> = ' + JSON.stringify(map, null, 2) + ';\n');
