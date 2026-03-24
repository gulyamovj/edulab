let input = document.querySelector('input[type=text]');
let list = document.querySelector('.task-list')
let form = document.querySelector('.form');
let todo = "";

form.addEventListener('submit', (e) => {
	const li = document.createElement('li');
	li.textContent = input.value;
	list.appendChild(li);

	input.value = "";

	e.preventDefault();
});

console.log(list.childNodes);