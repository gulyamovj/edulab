// Promise - специальный объект-настройка
// для работы с асинхронным кодом

// Promise имеет 3 состояния:
// pending - ожидание, исходное состояние
// fulfilled - выполнено успешно, получен результат
// rejected - выполнено с ошибкой

// Основные методы Promise:
// then() - обрабатывает fullfilled состояние
// catch() - обрабатывает rejected состояние

const promise = new Promise((fulfill, reject) => {
	console.log('Pending...');

	setTimeout(() => {
		if (Math.random() > 0.5) {
			fulfill('Ura')
		} else {
			reject('Uvy')
		}
	}, 3000)
})

promise
	.then((successData) => {
		console.log(`Успех: `, successData);
	})
	.catch((errorData) => {
		console.log(`Ошибка: `, errorData);
	})
	.finally(() => {
		console.log(`Независимо от результата будет выполнен в самом конце`);
	})