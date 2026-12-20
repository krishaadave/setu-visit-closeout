/*
 * Tests for the Setu rule engine.
 *
 * These are the rules the demo runs on, tested outside the browser. Each test names
 * the decision it protects, so a failure points at a product rule and not only at a
 * line of code. The decision ids (D4, D5, D6...) are the ones in DECISIONS.md.
 *
 * No dependencies. Run with:  node tests/setu-core.test.js
 */
const assert = require('assert');
const core = require('../core/setu-core.js');

const SAMPLE_HINGLISH = 'Aaj main Kamla Bai ke ghar gayi, umar 58 saal. Unko do din se bukhar hai, kal se zyada. BP check kiya, 148 by 94 aaya. Wajan nahi le payi. Saans lene mein takleef bata rahi thi. Aaram karne ko kaha, PHC referral diya. Agli visit somwar ko.';
const SAMPLE_HINDI = 'आज मैं सुनीता के यहाँ गई थी। वह गर्भवती है, सातवां महीना चल रहा है। बीपी 110/70 था, वजन 52 किलो। चक्कर आ रहे हैं बोल रही थीं। आईएफए गोलियाँ दे दीं। अगली विजिट अगले हफ्ते।';

let passed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log('PASS  ' + name);
  } catch (err) {
    failures.push({ name, message: err.message });
    console.log('FAIL  ' + name + '\n        ' + err.message);
  }
}

// ---- the shape of a record -------------------------------------------------

test('every field is present on every record, with a value and a status', () => {
  const f = core.extractFields(SAMPLE_HINGLISH);
  assert.strictEqual(Object.keys(f).length, core.FIELD_KEYS.length);
  core.FIELD_KEYS.forEach(k => {
    assert.ok(f[k], 'missing field ' + k);
    assert.strictEqual(typeof f[k].v, 'string', k + ' has no string value');
    assert.ok(['filled', 'review'].includes(f[k].status), k + ' has an unknown status');
  });
});

test('D11: an empty note produces no filled values, only review', () => {
  const f = core.extractFields('');
  core.FIELD_KEYS.forEach(k => {
    assert.strictEqual(f[k].status, 'review', k + ' was filled from nothing');
  });
});

// ---- what the rules may fill ----------------------------------------------

test('fills the age when the note states one', () => {
  assert.strictEqual(core.extractFields(SAMPLE_HINGLISH).age.v, '58');
  assert.strictEqual(core.extractFields(SAMPLE_HINGLISH).age.status, 'filled');
});

test('fills a BP reading with its unit', () => {
  const bp = core.extractFields(SAMPLE_HINGLISH).bp;
  assert.strictEqual(bp.v, '148/94 mmHg');
  assert.strictEqual(bp.status, 'filled');
});

test('fills the fever duration in days', () => {
  assert.strictEqual(core.extractFields(SAMPLE_HINGLISH).fever.v, '2 days');
});

test('fills a Hindi note: pregnancy visit, BP and weight', () => {
  const f = core.extractFields(SAMPLE_HINDI);
  assert.strictEqual(f.visit_type.v, 'Pregnancy (ANC)');
  assert.strictEqual(f.bp.v, '110/70 mmHg');
  assert.strictEqual(f.weight.v, '52 kg');
});

test('D7: the name is proposed, never filled - the worker confirms it', () => {
  const f = core.extractFields(SAMPLE_HINGLISH);
  assert.strictEqual(f.beneficiary.v, 'Kamla Bai');
  assert.strictEqual(f.beneficiary.status, 'review');
});

// ---- D4: blank and not-applicable are different states ---------------------

test('D4: a value the worker says she did not measure is recorded as not measured, not left blank', () => {
  const w = core.extractFields(SAMPLE_HINGLISH).weight;
  assert.strictEqual(w.v, 'Not measured');
  assert.strictEqual(w.status, 'filled');
});

test('D4: a symptom the note denies is recorded as denied, not as missing', () => {
  const f = core.extractFields('Unko bukhar nahi hai.');
  assert.strictEqual(f.fever.v, 'Not reported (denied in note)');
  assert.strictEqual(f.fever.status, 'filled');
});

// ---- D5: contradictions are surfaced, never resolved ----------------------

test('D5: two people named produces a question, not a pick', () => {
  const f = core.extractFields('Kamla Bai ke ghar gayi aur Sunita ke ghar bhi.');
  assert.strictEqual(f.beneficiary.status, 'review');
  assert.ok(/multiple people mentioned/.test(f.beneficiary.v), f.beneficiary.v);
  assert.ok(/Kamla Bai/.test(f.beneficiary.v) && /Sunita/.test(f.beneficiary.v), f.beneficiary.v);
});

test('D5: two ages produces a question, not a pick', () => {
  const f = core.extractFields('Umar 58 saal, doosri mahila ki umar 30 saal.');
  assert.strictEqual(f.age.status, 'review');
  assert.ok(/multiple ages mentioned/.test(f.age.v), f.age.v);
});

test('D5: two BP readings produce a question, not a pick', () => {
  const f = core.extractFields('BP 148 by 94 aaya, phir 140 by 90.');
  assert.strictEqual(f.bp.status, 'review');
  assert.ok(/multiple readings found/.test(f.bp.v), f.bp.v);
});

// ---- negation and danger signs -------------------------------------------

test('a denied danger sign is not counted as a danger sign', () => {
  const f = core.extractFields('Saans ki takleef nahi bata rahi.');
  assert.strictEqual(f.danger.status, 'filled');
  assert.ok(/None reported/.test(f.danger.v), f.danger.v);
});

test('a positive danger sign is recorded', () => {
  assert.strictEqual(core.extractFields(SAMPLE_HINGLISH).danger.v, 'breathlessness');
});

test('a referral to PHC is recorded as PHC', () => {
  assert.strictEqual(core.extractFields(SAMPLE_HINGLISH).referral.v, 'PHC');
});

// ---- D12: the confirmation gate ------------------------------------------

test('D12: nothing can be saved until the worker confirms', () => {
  const f = core.extractFields(SAMPLE_HINGLISH);
  assert.strictEqual(core.canSave(f, false), false);
  assert.strictEqual(core.canSave(f, true), true);
});

test('D12: a record with no fields cannot be saved even when confirmed', () => {
  assert.strictEqual(core.canSave(null, true), false);
});

test('pendingCount counts what the worker still has to decide', () => {
  const f = core.extractFields(SAMPLE_HINGLISH);
  const review = core.FIELD_KEYS.filter(k => f[k].status === 'review').length;
  assert.strictEqual(core.pendingCount(f), review);
  assert.ok(core.pendingCount(f) > 0);
});

// ---- the invariant behind all of it -------------------------------------

test('a field marked filled always carries a value, never an empty string', () => {
  [SAMPLE_HINGLISH, SAMPLE_HINDI, '', 'BP 148 by 94', 'do din se bukhar'].forEach(note => {
    const f = core.extractFields(note);
    core.FIELD_KEYS.forEach(k => {
      if (f[k].status === 'filled') {
        assert.ok(f[k].v.trim().length > 0, k + ' is filled but empty for note: ' + note);
      }
    });
  });
});

console.log('\n' + passed + ' passed, ' + failures.length + ' failed');
if (failures.length) {
  console.log('\nFailures:');
  failures.forEach(f => console.log('  - ' + f.name + ': ' + f.message));
  process.exit(1);
}
