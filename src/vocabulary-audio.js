export function vocabularyAudioText(example) {
  return example.text.replace(/\s*(?:\/|→)\s*/gu, ', ');
}

export function vocabularyAudioId(courseId, text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
  }
  return `${courseId}--vocabulary-${(hash >>> 0).toString(16).padStart(8, '0')}`;
}
