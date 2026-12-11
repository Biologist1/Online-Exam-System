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

/** Internal DEV service. ownerId must ultimately come from trusted identity. */
function createV2DraftExam_(ownerId, title, durationSec) {
  const input = validateV2DraftInput_(title, durationSec);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('DRAFT_LOCK_TIMEOUT');

  try {
    requireV2ActiveTeacher_(ownerId);
    const ss = openDevCoreDatabase_();
    const examId = Utilities.getUuid();
    const versionId = Utilities.getUuid();
    const now = new Date().toISOString();
    const draft = buildV2DraftRecords_(ownerId, input, examId, versionId, now);

    const plans = [
      {table: 'Exams', record: draft.exam},
      {table: 'ExamVersions', record: draft.version}
    ].map(item => {
      const {sheet, fields} = getV2Table_(item.table);
      const rows = readV2Rows_(item.table);
      const key = fields[0];
      if (rows.some(row => row[key] === item.record[key]) ||
          (item.table === 'ExamVersions' && rows.some(row => row.exam_id === examId))) {
        throw new Error('DRAFT_ID_COLLISION');
      }
      const rowIndex = sheet.getLastRow();
      if (rowIndex !== rows.length + 1) throw new Error('DRAFT_ROW_COUNT_CHANGED');
      if (rowIndex >= sheet.getMaxRows()) throw new Error('DRAFT_TABLE_FULL');
      return {
        request: buildV2UpdateRowRequest_(sheet.getSheetId(), rowIndex, fields, item.record),
        range: item.table + '!A' + (rowIndex + 1) + ':' +
          String.fromCharCode(64 + fields.length) + (rowIndex + 1),
        fields, record: item.record
      };
    });

    const requests = plans.map(plan => plan.request);
    // TODO: submit both requests with one Sheets API call.
    Sheets.Spreadsheets.batchUpdate({requests}, ss.getId());

    // Read through the same API, not a potentially cached SpreadsheetApp range.
    const response = Sheets.Spreadsheets.Values.batchGet(ss.getId(), {
      ranges: plans.map(plan => plan.range),
      valueRenderOption: 'UNFORMATTED_VALUE'
    });
    const ranges = response.valueRanges || [];
    if (ranges.length !== plans.length || !plans.every((plan, i) => {
      const values = (ranges[i].values || [])[0] || [];
      return values.length <= plan.fields.length && plan.fields.every((field, j) =>
        (j < values.length ? values[j] : '') === plan.record[field]);
    })) {
      throw new Error('DRAFT_VERIFICATION_FAILED');
    }
    return draft;
  } finally {
    lock.releaseLock();
  }
}
