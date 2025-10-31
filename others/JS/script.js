// Создание элемента в переменной
let div = document.createElement('div');
// Добавление названия класаа
div.className = 'alert'
// Добавление текстового узла
div.innerHTML = "<strong>Hello!</strong> There some message!";

// Вставка элемента (НУЖНО ДОПОЛНИТЬ)
document.body.prepend(div);

// Удаление узлов
setTimeout(() => div.remove(), 2000);

// Клонирование узла cloneNode(true) – глубокий клон, false - только сам объект.
let div2 = div.cloneNode(true);
document.body.prepend(div2);

// DocumentFragment специальный DOM узел – обертка для передачи списков узлов. 
let ul = document.querySelector('ul');
// function getListContent(x) {
//     let fragment = new DocumentFragment();

//     for (let i = 1; i <= x; i++) {
//         let li = document.createElement('li');
//         li.append(i);
//         fragment.append(li);
//     }

//     return fragment;
// }

// ul.append(getListContent(5)); // (*)


function getListContent() { // Подход без documentFragment
    let result = [];

    for (let i = 1; i <= 3; i++) {
        let li = document.createElement('li');
        li.append(i);
        result.push(li);
    }

    return result;
}

ul.append(...getListContent()); // append + оператор "..." = друзья!