const grid = [
    [1, 0, 0, 2],
    [1, 2, 3, 0],
    [1, 0, 0, 0],
    [3, 2, 0, 2]
];

const volcanoes = [];
for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
        if (grid[i][j] === 3) {
            volcanoes.push({ row: i, col: j });
        }
    }
}

console.log(volcanoes);


sldkfj; skljdf
slkdfj; asljkdf