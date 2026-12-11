/** Pure multiple-choice input validation; no database or identity access. */
function validateV2QuestionInput_(input) {
  const fields = ['prompt','options','correct_option_id','points'];
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      Object.keys(input).length !== fields.length ||
      !fields.every(f => Object.prototype.hasOwnProperty.call(input,f))) {
    throw new Error('INVALID_QUESTION_INPUT');
  }
  function text(value, limit, code) {
    if (typeof value !== 'string' || !value.trim() || value.trim().length > limit) {
      throw new Error(code);
    }
    if (/[\x00-\x09\x0B\x0C\x0E-\x1F\x7F]/.test(value)) {
      throw new Error('UNSAFE_QUESTION_TEXT');
    }
    return value.trim();
  }
  const prompt = text(input.prompt,4000,'INVALID_QUESTION_PROMPT');
  if (!Array.isArray(input.options) || input.options.length < 2 || input.options.length > 5) {
    throw new Error('INVALID_QUESTION_OPTIONS');
  }
  const ids = new Set(), labels = new Set();
  const options = Array.from(input.options, option => {
    if (!option || typeof option !== 'object' || Array.isArray(option) ||
        Object.keys(option).length !== 2 ||
        !Object.prototype.hasOwnProperty.call(option,'id') ||
        !Object.prototype.hasOwnProperty.call(option,'text')) {
      throw new Error('INVALID_QUESTION_OPTIONS');
    }
    if (typeof option.id !== 'string' || !/^[A-E]$/.test(option.id)) {
      throw new Error('INVALID_OPTION_ID');
    }
    if (ids.has(option.id)) throw new Error('DUPLICATE_OPTION_ID');
    const label = text(option.text,1000,'INVALID_OPTION_TEXT');
    if (labels.has(label)) throw new Error('DUPLICATE_OPTION_TEXT');
    ids.add(option.id);
    labels.add(label);
    return {id:option.id,text:label};
  });
  if (!ids.has(input.correct_option_id)) throw new Error('INVALID_CORRECT_OPTION');

  // Validate points using the MVP contract.
  if (!Number.isInteger(input.points) || input.points < 1 || input.points > 100) { throw new Error('INVALID_QUESTION_POINTS'); }

  return {prompt, options, correct_option_id:input.correct_option_id, points:input.points};
}

/** Caller must hold the script lock for any subsequent mutation. */
function requireV2OwnedDraft_(ownerId, versionId) {
  requireV2ActiveTeacher_(ownerId);
  if (typeof versionId !== 'string' || !versionId.trim() ||
      versionId !== versionId.trim()) throw new Error('INVALID_VERSION_ID');
  const version = findV2Record_('ExamVersions', versionId);
  if (!version) throw new Error('VERSION_NOT_FOUND');
  const exam = findV2Record_('Exams', version.exam_id);
  if (!exam) throw new Error('EXAM_NOT_FOUND');
  if (exam.owner_id !== ownerId) throw new Error('EXAM_OWNER_MISMATCH');
  if (exam.archived_at !== '') throw new Error('EXAM_ARCHIVED');
  if (version.status !== 'DRAFT' || version.published_at !== '') {
    throw new Error('VERSION_NOT_DRAFT');
  }
  return version;
}

/** Internal DEV mutation; never expose ownerId as a trusted client parameter. */
function addV2Question_(ownerId, versionId, input) {
  const normalized = validateV2QuestionInput_(input);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('QUESTION_LOCK_TIMEOUT');
  try {
    requireV2OwnedDraft_(ownerId, versionId);
    const ss = openDevCoreDatabase_();
    const {sheet, fields} = getV2Table_('Questions');
    const rows = readV2Rows_('Questions');
    const sameVersion = rows.filter(row => row.version_id === versionId);
    const ordinals = sameVersion.map(row => row.ordinal);
    if (ordinals.some(n => !Number.isInteger(n) || n < 1 || n > 200) ||
        new Set(ordinals).size !== ordinals.length) {
      throw new Error('QUESTION_ORDINAL_CORRUPTION');
    }

    // Complete the server-side numbering rule here.
    throw new Error('QUESTION_ORDINAL_NOT_IMPLEMENTED');

    if (ordinal > 200) throw new Error('QUESTION_LIMIT_REACHED');
    const questionId = Utilities.getUuid();
    if (rows.some(row => row.question_id === questionId)) {
      throw new Error('QUESTION_ID_COLLISION');
    }
    const rowIndex = sheet.getLastRow();
    if (rowIndex !== rows.length + 1) throw new Error('QUESTION_ROW_COUNT_CHANGED');
    if (rowIndex >= sheet.getMaxRows()) throw new Error('QUESTION_TABLE_FULL');
    const record = {
      question_id: questionId,
      version_id: versionId,
      ordinal,
      prompt: normalized.prompt,
      options_json: JSON.stringify(normalized.options),
      correct_option_id: normalized.correct_option_id,
      points: normalized.points
    };
    const request = buildV2UpdateRowRequest_(sheet.getSheetId(), rowIndex, fields, record);
    Sheets.Spreadsheets.batchUpdate({requests:[request]}, ss.getId());
    const range = 'Questions!A' + (rowIndex + 1) + ':G' + (rowIndex + 1);
    const response = Sheets.Spreadsheets.Values.get(ss.getId(), range,
      {valueRenderOption:'UNFORMATTED_VALUE'});
    const saved = (response.values || [])[0] || [];
    if (saved.length !== fields.length ||
        !fields.every((field,i) => saved[i] === record[field])) {
      throw new Error('QUESTION_VERIFICATION_FAILED');
    }
    return record;
  } finally {
    lock.releaseLock();
  }
}
