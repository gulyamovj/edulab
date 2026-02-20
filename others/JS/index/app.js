let tests = {
	"reverseString": { "str": "Привет" },
	"countOccurrences": { "str": "Hello World", "target": "h" },
	"truncateWords": { "str": "Привет Мир Привет Мир" },
	"replace": { "str": "Привет Мир", "search": " Мир", "replacement": "!!!" },
	"replaceAll": { "str": "Привет Мир", "search": "и", "replacement": "#" },
	"isNumeric": { "str": "a100" },
	"capitalizeWords": { "str": "привет мир Привет Мир" }
}



let testOutput = {
	"reverseString": "тевирП",
	"countOccurrences": 0,
	"truncateWords": "ПриветМирПриветМир",
	"replace": "Привет!!!",
	"replaceAll": "Пр#вет М#р",
	"isNumeric": false,
	"capitalizeWords": "Привет Мир Привет Мир"
}

class StringUtils {
	static reverseString(str) {
		return str.split("").reverse().join("");
	};

	static countOccurrences(str, target) {
		const regexp = new RegExp(`${target}`, 'gi');
		const matches = str.match(regexp);

		return matches ? matches.length : 0;
	};

	static truncateWords(str) {
		return str.split(' ').join("");
	}

	static replace(str, search, replacement) {
		return str.replace(search, replacement);
	};

	static replaceAll(str, search, replacement) {
		return str.replaceAll(search, replacement);
	}

	static isNumeric(str) {
		return Number.isFinite(Number(str));
	}

	static capitalizeWords(str) {
		return str.split(" ").map(x => x.slice(0, 1).toUpperCase() + x.slice(1)).join(" ");
	}

}


console.log('reverseString: ' + StringUtils.reverseString('Привет'));
console.log('countOccurrences: ' + StringUtils.countOccurrences('Hello World', 'h'));
console.log('truncateWords: ' + StringUtils.truncateWords('Привет Мир Привет Мир'));
console.log('replace: ' + StringUtils.replace('Привет Мир', ' Мир', '!!!'));
console.log('replaceAll: ' + StringUtils.replaceAll('Привет Мир', 'и', '#'));
console.log('isNumeric: ' + StringUtils.isNumeric('a100'));
console.log('capitalizeWords: ' + StringUtils.capitalizeWords('привет мир Привет Мир'));


