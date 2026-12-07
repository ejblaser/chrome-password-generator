
'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');

if (!globalThis.crypto) {
    globalThis.crypto = webcrypto;
}

require('../generator.js');

const generate = globalThis.generatePassword;

const symbolSet = '!@#$%^&*()-_=+[]{};:,.?';

test('Generates every supported password length', () => {
    for (let length = 8; length <= 20; length++) {
        for (const symbols of [true, false]) {
            assert.equal(generate(length, symbols).length, length);
        }
    }
});

test('Includes uppercase, lowercase and numeric characters', () => {
    for (let i = 0; i < 100; i++) {
        const password = generate(16, false);

        assert.match(password, /[A-Z]/);
        assert.match(password, /[a-z]/);
        assert.match(password, /[0-9]/);
    }
});

test('Includes special characters when enabled', () => {
    for (let i = 0; i < 100; i++) {
        const password = generate(16, true);

        assert.ok(
            [...password].some(c => symbolSet.includes(c))
        );
    }
});

test('Excludes special characters when disabled', () => {
    for (let i = 0; i < 100; i++) {
        assert.match(generate(16, false), /^[A-Za-z0-9]+$/);
    }
});

test('Uses only permitted characters', () => {
    const allowed =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZ' +
        'abcdefghijklmnopqrstuvwxyz' +
        '0123456789' + symbolSet;

    for (let i = 0; i < 100; i++) {
        const password = generate(20, true);

        assert.ok(
            [...password].every(c => allowed.includes(c))
        );
    }
});

test('Rejects invalid password lengths', () => {
    const invalid = [0, 7, 21, 100, -1, 8.5, '16', NaN];

    for (const length of invalid) {
        assert.throws(() => generate(length, true), RangeError);
    }
});

test('Produces varied password output', () => {
    const passwords = new Set();

    for (let i = 0; i < 1000; i++) {
        passwords.add(generate(20, true));
    }

    assert.equal(passwords.size, 1000);
});
