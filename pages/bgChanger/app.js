// console.dir(document);
const button = document.getElementById('btn');
const color = document.querySelector(".color");
const prevColor = document.querySelector(".prev");;
let historyArr = [];

const hex = [
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"
];

button.addEventListener("click", () => {
    let hexColor = generateHex();
    historyArr.push(hexColor);
    document.body.style.backgroundColor = hexColor;
    color.textContent = hexColor;
});

function generateHex(){
    let hexColor = "#";
    
    for(let i = 0; i < 6; i++){
        hexColor += hex[getRandomNumber()];
    };

    return hexColor;
};


function getRandomNumber(){
    return Math.floor(Math.random() * hex.length);
};



let codeName = "some query"
