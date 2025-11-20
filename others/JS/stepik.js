const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// -- ваш код начинается тут

function countTowers(grid) {

    for (let i = 0; i < grid.length; i++) {
        for (let y = 0; y < grid[i].length; y++) {
            console.log(grid[0][y]);
        }
    }
}

// -- ваш код заканчивается тут

rl.on('line', (input) => {
    let grid = JSON.parse(input);
    let result = countTowers(grid);
    console.log(result);
    rl.close();
});


