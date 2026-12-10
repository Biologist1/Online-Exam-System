/** DEV-only pure input validation. No database access. */
function validateV2DraftInput_(title, durationSec) {
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 200) {
    throw new Error('INVALID_EXAM_TITLE');
  }
  const normalizedTitle = title.trim();
  if (/^[=+\-@']/.test(normalizedTitle) || /[\r\n\t]/.test(title)) {
    throw new Error('UNSAFE_EXAM_TITLE');
  }

  // Duration validation: replace the placeholder with the agreed rule.
  throw new Error('DURATION_CHECK_NOT_IMPLEMENTED');

  return {title: normalizedTitle, duration_sec: durationSec};
}
