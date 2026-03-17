let start = 20; // number

function* primeNumberGenerator(start) {
	function isPrime(n) {
		if (n < 2) return false;

		for (let i = 2; i <= Math.sqrt(n); i++) {
			if (n % i === 0) {
				return false;
			}
		}

		return true;
	}

	for (let i = start; true; i++) {
		if (isPrime(i)) {
			yield i;
		}
	}
}

let generator = primeNumberGenerator(start);
let result = `${generator.next().value} ${generator.next().value} ${generator.next().value}`;
console.log(result);