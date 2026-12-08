let [A, B] = [[1, 2, 3, 4, 5], [8, 7, 3, 2, 1]];
let result = [];
let left = [];
let right = [];

for (let num of A) {
	if (!B.includes(num)) {
		left.push(num)
	}
}

for (let num of B) {
	if (!A.includes(num)) {
		right.push(num)
	}
}

result = [...left, ...right]

console.log(result);