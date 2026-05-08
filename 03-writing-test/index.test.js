import {test} from 'node:test'
import assert from 'node:assert'
import {sum} from './index.js'

test('sum harus menjumlahkan dua angka dengan benar ', () => {
  const numberA = 7;
  const numberB = 3;
  const expectedValue = 10;

  const result = sum(numberA, numberB);

  assert.strictEqual(result, expectedValue, `Hasil harus ${expectedValue}`);
});

test('sum harus mengembalikan angka yang sama jika salah satu angka adalah 0', () => {
  const numberA = 7;
  const numberB = 0;
  const expectedValue = 7;

  const result = sum(numberA, numberB);

  assert.strictEqual(result, expectedValue, `Hasil harus ${expectedValue}`);
});

test('sum harus bisa menjumlahkan satu angka negatif dan satu angka positif', () => {
  const numberA = -9;
  const numberB = 3;
  const expectedValue = -6;

  const result = sum(numberA, numberB);

  assert.strictEqual(result, expectedValue, `Hasil harus ${expectedValue}`);
});

test('sum harus bisa menjumlahkan dua angka negatif', () => {
  const numberA = -5;
  const numberB = -3;
  const expectedValue = -8;

  const result = sum(numberA, numberB);

  assert.strictEqual(result, expectedValue, `Hasil harus ${expectedValue}`);
});

test('sum harus bisa menjumlahkan dua angka desimal', () => {
  const numberA = 2.5;
  const numberB = 3.7;
  const expectedValue = 6.2;

  const result = sum(numberA, numberB);

  assert.strictEqual(result, expectedValue, `Hasil harus ${expectedValue}`);
});
