// let div = document.createElement('div');
// console.log(div);
// div.className = 'alert';
// div.innerHTML = '<strong>Всем привет!</strong> Вы прочитали важное сообщение.';

// document.body.append(div);
// setTimeout(() => div.remove(), 2000);

// let div2 = div.cloneNode(true);
// div2.querySelector('strong').innerHTML = 'Всем пока!';
// div.after(div2);

let h1 = document.createElement('h1');
let textNode = document.createTextNode('This is the heading!');
let text = 'I\'m the heading from JavaScript';
h1.innerHTML = text;
console.log(h1);

document.body.append(h1)

