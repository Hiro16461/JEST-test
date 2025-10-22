export const capitalize = (string) => {
	return string[0].toUpperCase() + string.slice(1);
};

export const reverseString = (string) => {
	return string.split('').reverse().join('');
};

export const calculator = {
	add: function (num1, num2) {
		return num1 + num2;
	},
	sub: function (num1, num2) {
		return num1 - num2;
	},
	mul: function (num1, num2) {
		return num1 * num2;
	},
	div: function (num1, num2) {
		return num1 / num2;
	},
};

export const caesarCipher = (string, key) => {
	let cipher = [];
	string.split('').map((char) => {
		let charCode = char.charCodeAt(char[0]);
		if (charCode >= 65 && charCode <= 90)
			cipher.push(String.fromCharCode(((charCode - 65 + key) % 26) + 65));
		else if (charCode >= 97 && charCode <= 122)
			cipher.push(String.fromCharCode(((charCode - 97 + key) % 26) + 97));
		else {
			cipher.push(String.fromCharCode(charCode));
		}
	});
	return cipher.join('');
};


export const analyzeArray = (array) => {
    let average = array.reduce((prev, curr) => prev + curr, 0) / array.length;
    let min = Math.min(...array);
    let max = Math.max(...array);
    let length = array.length;

    return {average,min,max,length}
}
