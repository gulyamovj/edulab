let data = 'aaabbbbcccddddeeeff';
let result = "";
let counter = 1;

for (let i = 0; i < data.length; i++) {
	const current = data[i]
	const next = data[i + 1];

	if (current == next) {
		counter += 1;
	} else {
		result += counter + current;
		counter = 1;
	}
}

result = result.length >= data.length ? data : result;

console.log(result);

