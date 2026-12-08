let data = 'Пример с (123) различными !@# и ? знаками';
// let data = ' Пример  текста с числом 123 и словом test. Еще  один пример с цифрами: 789xyz '
let result = "";


let tokens = data.split(/(\s+|[^\w]+)/);

result = tokens
	.filter(token => {
		if (/^[a-zA-Zа-яА-Я0-9]+$/.test(token)) {
			return !/\d/.test(token);
		}
		return true;
	})
	.join('')
	.replace(/\s+/g, ' ')
	.trim();

console.log(result)