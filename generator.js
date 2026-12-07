(() => {
  'use strict';
  const groups = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789'];
  const symbols = '!@#$%^&*()-_=+[]{};:,.?';
  function randomIndex(n) {
    const value = new Uint32Array(1);
    const limit = 2 ** 32 - (2 ** 32 % n);
    do { crypto.getRandomValues(value); } while (value[0] >= limit);
    return value[0] % n;
  }
  function generate(length, includeSymbols) {
    if (!Number.isInteger(length) || length < 8 || length > 20) throw new RangeError('Length must be 8–20');
    const required = includeSymbols ? [...groups, symbols] : groups;
    const alphabet = required.join('');
    // Reject candidates missing a required character class, preserving uniform sampling.
    let result;
    do {
      result = Array.from({length}, () => alphabet[randomIndex(alphabet.length)]).join('');
    } while (!required.every(group => [...result].some(c => group.includes(c))));
    return result;
  }
  globalThis.generatePassword = generate;
})();
