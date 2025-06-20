const Person = function(name, age){
    this.name = name;
    this.age = age;

    this.info = function(){
        console.log(`Hi! My name is ${this.name} and I'm ${this.age} years old young boy.`);
    };

};

let newPerson = new Person('Jack', 60);

newPerson.info();

let input = prompt("Введите ваше имя:");

console.log(`Ваше имя ${input}.`);