/** Pure publication preflight. Does not change the question records. */
function summarizeV2PublishQuestions_(questions, versionId) {
  if (!Array.isArray(questions)) throw new Error('PUBLISH_INVALID_QUESTION');
  if (!questions.length) throw new Error('PUBLISH_EMPTY_EXAM');
  if (questions.length > 200) throw new Error('PUBLISH_QUESTION_LIMIT');
  const ids = new Set();
  const ordinals = new Set();
  for (const q of questions) {
    if (!q || typeof q.question_id !== 'string' || !q.question_id.trim() ||
        q.question_id !== q.question_id.trim() || ids.has(q.question_id) ||
        typeof versionId !== 'string' || !versionId.trim() || q.version_id !== versionId) {
      throw new Error('PUBLISH_INVALID_QUESTION');
    }
    ids.add(q.question_id);
    if (!Number.isInteger(q.ordinal) || q.ordinal < 1 ||
        q.ordinal > questions.length || ordinals.has(q.ordinal)) {
      throw new Error('PUBLISH_INVALID_ORDINAL');
    }
    ordinals.add(q.ordinal);
    try {
      const options = JSON.parse(q.options_json);
      const normalized = validateV2QuestionInput_({
        prompt:q.prompt,options,correct_option_id:q.correct_option_id,points:q.points
      });
      if (normalized.prompt !== q.prompt ||
          JSON.stringify(normalized.options) !== q.options_json) {
        throw new Error('NONCANONICAL_QUESTION');
      }
    } catch (error) {
      throw new Error('PUBLISH_INVALID_QUESTION');
    }
  }
  // Aggregate the validated question points.
  return {
    question_count: questions.length,
    max_score: questions.reduce((sum, q) => sum + q.points, 0)
  };
}

/** Internal DEV publication. Caller identity must be established server-side. */
function publishV2Exam_(ownerId, versionId) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('PUBLISH_LOCK_TIMEOUT');
  try {
    const version = requireV2OwnedDraft_(ownerId, versionId);
    if (version.scoring_policy !== 'POINTS_ONLY') {
      throw new Error('PUBLISH_INVALID_SCORING_POLICY');
    }
    const questions = readV2Rows_('Questions').filter(q => q.version_id === versionId);
    const summary = summarizeV2PublishQuestions_(questions, versionId);
    const ss = openDevCoreDatabase_();
    const {sheet, fields} = getV2Table_('ExamVersions');
    const rows = readV2Rows_('ExamVersions');
    const index = rows.findIndex(row => row.version_id === versionId);
    if (index < 0 || !fields.every(field => rows[index][field] === version[field])) {
      throw new Error('PUBLISH_VERSION_CHANGED');
    }

    // TODO: construct the new version record, preserving all existing fields.
    const published = {...version, status: 'PUBLISHED', published_at: new Date().toISOString()};

    const request = buildV2UpdateRowRequest_(sheet.getSheetId(), index + 1, fields, published);
    Sheets.Spreadsheets.batchUpdate({requests:[request]}, ss.getId());
    const saved = readV2Rows_('ExamVersions');
    if (saved.length !== rows.length || !saved.every((row,i) =>
      fields.every(field => row[field] === (i === index ? published : rows[i])[field]))) {
      throw new Error('PUBLISH_VERIFICATION_FAILED');
    }
    return {version:published, ...summary};
  } finally {
    lock.releaseLock();
  }
}
