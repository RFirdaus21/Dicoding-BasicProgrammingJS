import {test} from 'node:test'
import assert from 'node:assert'
import sum from './index.js'

test('sum harus mengembalikan 0 jika salah satu argumen bukan angka', () => {
  const numberA = '7';
  const numberB = 3;
  const expectedValue = 0;
  const result = sum(numberA, numberB);
  assert.strictEqual(result, expectedValue);
  console.log(`Test 1 passed! ${numberA} + ${numberB} = ${expectedValue}`);
});

test('sum harus mengembalikan 0 jika salah satu argumen adalah angka negatif', () => {
  const numberA = -5;
  const numberB = 10;
  const expectedValue = 0;
  const result = sum(numberA, numberB);
  assert.strictEqual(result, expectedValue);
  console.log(`Test 2 passed! ${numberA} + ${numberB} = ${expectedValue}`);
});

test('sum harus mengembalikan jumlah dari dua angka positif', () => {
  const numberA = 5;
  const numberB = 10;
  const expectedValue = 15;
  const result = sum(numberA, numberB);
  assert.strictEqual(result, expectedValue);    
  console.log(`Test 3 passed! ${numberA} + ${numberB} = ${expectedValue}`);
});
