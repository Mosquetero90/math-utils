/**
 * Math Utils - A simple math utility library
 * @module math-utils
 */

/**
 * Adds two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum of a and b
 * @example
 * add(2, 3) // returns 5
 */
export function add(a, b) {
  return a + b;
}

/**
 * Subtracts the second number from the first
 * @param {number} a - First number (minuend)
 * @param {number} b - Second number (subtrahend)
 * @returns {number} The difference of a and b
 * @example
 * subtract(5, 3) // returns 2
 */
export function subtract(a, b) {
  return a - b;
}

/**
 * Multiplies two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The product of a and b
 * @example
 * multiply(4, 3) // returns 12
 */
export function multiply(a, b) {
  return a * b;
}

/**
 * Divides the first number by the second
 * @param {number} a - First number (dividend)
 * @param {number} b - Second number (divisor)
 * @returns {number} The quotient of a and b
 * @throws {Error} Throws an error if divisor is zero
 * @example
 * divide(10, 2) // returns 5
 */
export function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

/**
 * Default export with all math operations
 */
export default {
  add,
  subtract,
  multiply,
  divide
};

