// Run: node --test tests/mathify.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mathify, toTex } from '../src/mathify.ts'

test('short English words stay prose', () => {
  assert.equal(mathify('Isolate x in 3x + 5 = 20 using two inverse steps.'), 'Isolate x in \\(3x + 5 = 20\\) using two inverse steps.')
  assert.equal(mathify('2x = 10, so x = 5.'), '\\(2x = 10\\), so \\(x = 5\\).')
  assert.equal(mathify('Solve for x: x + 7 = 15'), 'Solve for x: \\(x + 7 = 15\\)')
})

test('short Spanish words stay prose', () => {
  assert.equal(mathify('Aísla x en 3x + 5 = 20 con dos pasos inversos.'), 'Aísla x en \\(3x + 5 = 20\\) con dos pasos inversos.')
  assert.equal(mathify('Si x es 4, y en 2x + 1 = 9 se cumple.'), 'Si x es 4, y en \\(2x + 1 = 9\\) se cumple.')
  assert.equal(mathify('Quita primero el +5, luego divide.'), 'Quita primero el +5, luego divide.')
  assert.equal(mathify('2x = 10, así que x = 5.'), '\\(2x = 10\\), así que \\(x = 5\\).')
})

test('currency stays text with an escaped dollar', () => {
  assert.equal(mathify('You save $50 a week.'), 'You save \\$50 a week.')
  assert.equal(mathify('A $1,000 budget'), 'A \\$1,000 budget')
})

test('fractions', () => {
  assert.equal(mathify('x/2 = 6'), '\\(\\frac{x}{2} = 6\\)')
  assert.equal(mathify('m = 6/2 = 3'), '\\(m = \\frac{6}{2} = 3\\)')
})

test('exponents', () => {
  assert.equal(mathify('x² + 1'), '\\(x^2 + 1\\)')
  assert.equal(mathify('Compute 2^3.'), 'Compute \\(2^3\\).')
  assert.equal(mathify('2^3 = 8'), '\\(2^3 = 8\\)')
})

test('slope-intercept form', () => {
  assert.equal(mathify('y = mx + b'), '\\(y = mx + b\\)')
})

test('inequalities', () => {
  assert.equal(mathify('2x + 1 > 7'), '\\(2x + 1 > 7\\)')
  assert.equal(mathify('x ≤ 5'), '\\(x \\le  5\\)')
  assert.equal(mathify('x ≠ 3'), '\\(x \\ne  3\\)')
})

test('accented Spanish words are never split into maths', () => {
  assert.equal(mathify('Resta 5 en ambos lados: 3x = 15.'), 'Resta 5 en ambos lados: \\(3x = 15\\).')
  assert.equal(mathify('También: x − 2 = 4'), 'También: \\(x - 2 = 4\\)')
})

test('GCF', () => {
  assert.equal(mathify('The GCF of 12 and 18 is 6.'), 'The GCF of 12 and 18 is 6.')
  assert.equal(mathify('GCF = 3x'), '\\(GCF = 3x\\)')
})

test('toTex symbols', () => {
  assert.equal(toTex('3 × 4 ÷ 2 − 1'), '3 \\times  4 \\div  2 - 1')
})

test('middle-dot products stay one expression', () => {
  assert.equal(mathify('costs 4·3 + 4·2 in total'), 'costs \\(4\\cdot 3 + 4\\cdot 2\\) in total')
})

test('a sign after a Spanish "y" or "o" is a negative number, not subtraction', () => {
  assert.equal(mathify('Compara −9 y −4'), 'Compara −9 y −4')
  assert.equal(mathify('¿Cuál es mayor: −3 o −8?'), '¿Cuál es mayor: −3 o −8?')
  assert.equal(mathify('y − 4 = 2'), '\\(y - 4 = 2\\)')
  assert.equal(mathify('3x+5 = 20'), '\\(3x+5 = 20\\)')
})

test('subscripted variables and parenthesized expressions stay balanced', () => {
  assert.equal(mathify('m = (y₂−y₁)/(x₂−x₁)'), '\\(m = (y_2-y_1)/(x_2-x_1)\\)')
  assert.equal(mathify('For 3(x − 2) = 2x + 4, distribute first.'), 'For \\(3(x - 2) = 2x + 4\\), distribute first.')
  assert.equal(mathify('subtract 3 (2x = 8) and divide'), 'subtract 3 (\\(2x = 8\\)) and divide')
  assert.equal(mathify('in 2(x + 3) = 14, divide by 2'), 'in \\(2(x + 3) = 14\\), divide by 2')
  assert.equal(mathify('(x + 2)(x + 3) = x² + 5x + 6'), '\\((x + 2)(x + 3) = x^2 + 5x + 6\\)')
  assert.equal(mathify('xᵃ · xᵇ = xᵃ⁺ᵇ and (x²)³ = x⁶'), '\\(x^a \\cdot  x^b = x^{a+b}\\) and \\((x^2)^3 = x^6\\)')
  assert.equal(mathify('The value |−7| = 7.'), 'The value \\(|-7| = 7\\).')
})

test('units are not variables', () => {
  assert.equal(mathify('180 lb + x lb'), '180 lb + x lb')
})
