let tests = {
	"reverseString": { "str": "Привет" },
	"countOccurrences": { "str": "Hello World", "target": "h" },
	"truncateWords": { "str": "Привет Мир Привет Мир" },
	"replace": { "str": "Привет Мир", "search": " Мир", "replacement": "!!!" },
	"replaceAll": { "str": "Привет Мир", "search": "и", "replacement": "#" },
	"isNumeric": { "str": "a100" }, "capitalizeWords": { "str": "привет мир Привет Мир" }
}



let testOutput = {
	"reverseString": { "str": "Привет" },
	"countOccurrences": { "str": "Hello World", "target": "h" },
	"truncateWords": { "str": "Привет Мир Привет Мир" },
	"replace": { "str": "Привет Мир", "search": " Мир", "replacement": "!!!" },
	"replaceAll": { "str": "Привет Мир", "search": "и", "replacement": "#" },
	"isNumeric": { "str": "a100" }, "capitalizeWords": { "str": "привет мир Привет Мир" }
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


let str = new StringUtils()

console.log(str.reverseString("Привет"));