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
  // Complete the point aggregation and return the summary.
  return {
    question_count: questions.length,
    max_score: questions.reduce((sum, q) => sum + q.points, 0)
  };
}
