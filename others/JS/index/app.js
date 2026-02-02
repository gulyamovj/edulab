let data = {
	"gameField": [
		[0, 0, 0, 1],
		[0, 1, 0, 0],
		[0, 0, 0, 0],
		[0, 0, 1, 0]],
	"steps": [
		"down",
		"down",
		"down",
		"down",
		"right",
		"right",
		"right",
		"right",
		"right"]
}
let gameField = data.gameField;
let steps = data.steps;
let result = {}; // object

function Player(startX, startY, gameField) {
	this.x = startX;
	this.y = startY;

	this.getPosition = function () {
		return {
			x: this.x,
			y: this.y,
		}
	}
}

Player.prototype.moveUp = function () {
	let curRow = gameField[this.getPosition().x];
	let curY = curRow[this.getPosition().y]

	if (this.getPosition().y > 0 && curY != 1) {
		this.y -= 1;
	}
};

Player.prototype.moveDown = function () {
	let curRow = gameField[this.getPosition().x];
	let curY = curRow[this.getPosition().y];

	if ((curRow.length - 1) > this.getPosition().x && curY != 1) {
		this.y += 1;
	}

};

Player.prototype.moveLeft = function () {
	let curRow = gameField[this.getPosition().x];
	let curX = curRow[this.getPosition().x]

	if (curRow[curX - 1] != undefined && curX != 1) {
		this.x -= 1;
	}

};

Player.prototype.moveRight = function () {
	let curRow = gameField[this.getPosition().x];
	let curX = curRow[this.getPosition().x]

	if (curRow[curX + 1] != undefined && curX != 1) {
		this.x += 1;;
	}

};

Player.prototype.processSteps = function (steps) {
	steps.forEach(step => {
		if (step === 'up') {
			this.moveUp();
		}
		else if (step === 'down') {
			this.moveDown();
		}
		else if (step === 'left') {
			this.moveLeft();
		}
		else if (step === 'right') {
			this.moveRight();
		}
	});

};

let player1 = new Player(0, 0, gameField);
player1.processSteps(steps);
result = player1.getPosition();

console.log(result);