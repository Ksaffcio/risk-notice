// Two questions decide the notice: does it work, and what can it cost you?
// "Disputed" answers only the first, so it can't warn anybody about the second.
export const EVIDENCE = ['established', 'plausible', 'disputed', 'none'];
export const HARM = ['low', 'clinician', 'severe'];

/** @returns {{level:'stop'|'doctor'|'info', title:string, body:string}|null} */
export function notice({ evidence, harm, risk = '', technique = true }) {
  if (!technique) return null; // a claim about dating or a rating scale is not a medical technique
  if (!EVIDENCE.includes(evidence)) throw new Error(`Unknown evidence: ${evidence}`);
  if (!HARM.includes(harm)) throw new Error(`Unknown harm: ${harm}`);
  if (harm !== 'low' && !risk) throw new Error(`"${harm}" needs a named risk`);
  if (harm === 'severe') return {
    level: 'stop', title: "Don't try this.",
    body: `${risk}${evidence === 'none' ? ' No clinical evidence shows that it works.' : ''}`,
  };
  if (harm === 'clinician') return { level: 'doctor', title: 'Only with a doctor.', body: risk };
  if (evidence === 'established') return null;
  const body = {
    plausible: 'Used in practice, but good trials are limited.',
    disputed: 'Weak or conflicting evidence. Risk is low if you do it gently.',
    none: 'No clinical evidence shows that it works. Risk is low.',
  }[evidence];
  return { level: 'info', title: 'Unproven.', body: risk ? `${body} ${risk}` : body };
}
