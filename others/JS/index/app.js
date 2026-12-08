let input = document.querySelector('input[type=text]');
let list = document.querySelector('.task-list')
let form = document.querySelector('.form');
let todo = "";

function createItem(value) {
	const div = document.createElement('div');
	const leftSide = document.createElement('div');
	const rightSide = document.createElement('div');
	const input = document.createElement('input');
	const button = document.createElement('button');

	div.classList = 'todo-item';
	leftSide.classList = 'left';
	rightSide.classList = 'right';
	input.type = 'checkbox'

	leftSide.appendChild(input);
	rightSide.appendChild(button);

	div.appendChild(leftSide);
	div.appendChild(rightSide);

	input.innerText = value;

	console.log(value);

	return div;
}

form.addEventListener('submit', (e) => {
	e.preventDefault();

	list.appendChild(createItem(input.value));

	input.value = "";

});


