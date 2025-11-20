/**
 * Tests for Math Utils library
 */

import { strict as assert } from 'node:assert';
import { add, subtract, multiply, divide } from './index.js';
import mathUtils from './index.js';

// Test colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
};

let testsPassed = 0;
let testsFailed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`${colors.green}✓${colors.reset} ${name}`);
    testsPassed++;
  } catch (error) {
    console.log(`${colors.red}✗${colors.reset} ${name}`);
    console.log(`  ${colors.red}Error:${colors.reset} ${error.message}`);
    testsFailed++;
  }
}

console.log(`${colors.yellow}Running tests...${colors.reset}\n`);

// Test add function
test('add(2, 3) should return 5', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('add(-5, 10) should return 5', () => {
  assert.strictEqual(add(-5, 10), 5);
});

test('add(0, 0) should return 0', () => {
  assert.strictEqual(add(0, 0), 0);
});

test('add(1.5, 2.5) should return 4', () => {
  assert.strictEqual(add(1.5, 2.5), 4);
});

// Test subtract function
test('subtract(5, 3) should return 2', () => {
  assert.strictEqual(subtract(5, 3), 2);
});

test('subtract(10, 15) should return -5', () => {
  assert.strictEqual(subtract(10, 15), -5);
});

test('subtract(0, 0) should return 0', () => {
  assert.strictEqual(subtract(0, 0), 0);
});

test('subtract(5.5, 2.3) should return 3.2', () => {
  assert.strictEqual(subtract(5.5, 2.3), 3.2);
});

// Test multiply function
test('multiply(4, 3) should return 12', () => {
  assert.strictEqual(multiply(4, 3), 12);
});

test('multiply(-5, 3) should return -15', () => {
  assert.strictEqual(multiply(-5, 3), -15);
});

test('multiply(0, 100) should return 0', () => {
  assert.strictEqual(multiply(0, 100), 0);
});

test('multiply(2.5, 4) should return 10', () => {
  assert.strictEqual(multiply(2.5, 4), 10);
});

// Test divide function
test('divide(10, 2) should return 5', () => {
  assert.strictEqual(divide(10, 2), 5);
});

test('divide(15, 3) should return 5', () => {
  assert.strictEqual(divide(15, 3), 5);
});

test('divide(7, 2) should return 3.5', () => {
  assert.strictEqual(divide(7, 2), 3.5);
});

test('divide(-10, 2) should return -5', () => {
  assert.strictEqual(divide(-10, 2), -5);
});

test('divide(10, 0) should throw an error', () => {
  assert.throws(() => {
    divide(10, 0);
  }, {
    name: 'Error',
    message: 'Division by zero is not allowed'
  });
});

// Test default export
test('mathUtils.add(2, 3) should return 5', () => {
  assert.strictEqual(mathUtils.add(2, 3), 5);
});

test('mathUtils.subtract(10, 4) should return 6', () => {
  assert.strictEqual(mathUtils.subtract(10, 4), 6);
});

test('mathUtils.multiply(3, 4) should return 12', () => {
  assert.strictEqual(mathUtils.multiply(3, 4), 12);
});

test('mathUtils.divide(20, 4) should return 5', () => {
  assert.strictEqual(mathUtils.divide(20, 4), 5);
});

// Test summary
console.log(`\n${colors.yellow}Test Summary:${colors.reset}`);
console.log(`${colors.green}Passed: ${testsPassed}${colors.reset}`);
if (testsFailed > 0) {
  console.log(`${colors.red}Failed: ${testsFailed}${colors.reset}`);
}

const totalTests = testsPassed + testsFailed;
if (testsFailed === 0) {
  console.log(`\n${colors.green}All ${totalTests} tests passed! ✓${colors.reset}\n`);
  process.exit(0);
} else {
  console.log(`\n${colors.red}${testsFailed} test(s) failed! ✗${colors.reset}\n`);
  process.exit(1);
}

