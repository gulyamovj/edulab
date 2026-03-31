let [data, idx] = [[10, 20, 30, 40, 50], [15, 1, 2, 2, 10]]
let result = []; // number


for (let i = 0; i < data.length; i++) {
	result.push(data[idx[i]] ? data[idx[i]] : -1)
}

console.log(result);