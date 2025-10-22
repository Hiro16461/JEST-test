import { capitalize } from './index';
import { reverseString } from './index';
import { calculator } from './index';
import { caesarCipher } from './index';
import { analyzeArray } from './index';

test('Capitalize', () => {
	expect(capitalize('string')).toBe('String');
});

test('Reverse string', () => {
	expect(reverseString('string')).toBe('gnirts');
});

test('add two numbers', () => {
	expect(calculator.add(2, 3)).toBe(5);
});

test('subtract two numbers', () => {
	expect(calculator.sub(3, 2)).toBe(1);
});

test('multiply two numbers', () => {
	expect(calculator.mul(4, 3)).toBe(12);
});

test('divide two numbers', () => {
	expect(calculator.div(8, 4)).toBe(2);
});

test('Ceasar Cipher', () => {
	expect(caesarCipher('xyz', 3)).toMatch('abc');
});

test('Caesar Cipher (Case Preserved)', () => {
	expect(caesarCipher('HeLLo', 3)).toMatch('KhOOr');
});

test('Caesar Cipher (Punctuations)', () => {
	expect(caesarCipher('Hello, World!', 3)).toMatch('Khoor, Zruog!');
});

test('Analyze Array', () => {
	expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
		average: 4,
		min: 1,
		max: 8,
		length: 6,
	});
});
