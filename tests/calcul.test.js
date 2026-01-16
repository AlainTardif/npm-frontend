// tests/calcul.test.js
const { additionner } = require('./calcul');

test('additionner 2 + 3 donne 5', () => {
  expect(additionner(2, 3)).toBe(5);
});
