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

  // TODO: validate points using the MVP contract.
  if (!Number.isInteger(input.points) || input.points < 1 || input.points > 100) { throw new Error('INVALID_QUESTION_POINTS'); }

  return {prompt, options, correct_option_id:input.correct_option_id, points:input.points};
}
