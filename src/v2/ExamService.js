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
  if (!Number.isInteger(durationSec) || durationSec < 60 || durationSec > 10800) { throw new Error('INVALID_DURATION_SEC'); }

  return {title: normalizedTitle, duration_sec: durationSec};
}

function requireV2ActiveTeacher_(ownerId) {
  if (typeof ownerId !== 'string' ||
      !ownerId.trim() ||
      ownerId !== ownerId.trim()) {
    throw new Error('INVALID_OWNER_ID');
  }

  const owner = findV2Record_('Users', ownerId);

  if (!owner) {
    throw new Error('OWNER_NOT_FOUND');
  }

  if (owner.role !== 'TEACHER' || owner.active !== true) {
    throw new Error('OWNER_NOT_ACTIVE_TEACHER');
  }

  return owner;
}

function buildV2DraftRecords_(ownerId, input, examId, versionId, now) {
  return {
    exam: {
      exam_id: examId,
      owner_id: ownerId,
      title: input.title,
      created_at: now,
      archived_at: ''
    },
    version: {
      version_id: versionId,
      exam_id: examId,
      version_no: 1,
      status: 'DRAFT',
      duration_sec: input.duration_sec,
      scoring_policy: 'POINTS_ONLY',
      created_at: now,
      published_at: ''
    }
  };
}
