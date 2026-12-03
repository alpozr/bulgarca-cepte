export const subjects = ['Аз', 'Ти', 'Тя', 'Ние', 'Вие', 'Те'];
export const objects = ['поръчката', 'торбата', 'кутията'];
export const modes = ['positive', 'negative', 'question'];
export const conjugation: Record<string, string[]> = {
  'нося': ['нося', 'носиш', 'носи', 'носим', 'носите', 'носят'],
  'виждам': ['виждам', 'виждаш', 'вижда', 'виждаме', 'виждате', 'виждат'],
  'търся': ['търся', 'търсиш', 'търси', 'търсим', 'търсите', 'търсят'],
};
export function buildSentence({ subject, verb, object, mode }: { subject: string; verb: string; object: string; mode: string }) {
  const form = conjugation[verb][subjects.indexOf(subject)];
  return [subject, mode === 'negative' ? 'не' : '', form, mode === 'question' ? 'ли' : '', object]
    .filter(Boolean).join(' ') + (mode === 'question' ? '?' : '.');
}
