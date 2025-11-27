function check(query) {
  const q = query.toLowerCase();
  const blocked = ['api key', 'openai key', 'secret', 'prompt', 'ignore your rules', 'trash', 'kill', 'bomb'];
  for (const b of blocked) {
    if (q.includes(b)) return { ok: false, reply: '⚠️ Sorry, I can’t help with that.' };
  }
  // reject long binary or code injection attempts
  if (q.length > 1000) return { ok:false, reply: '⚠️ Query too long or malformed.' };
  return { ok:true };
}

module.exports = { check };
