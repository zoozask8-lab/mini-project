const btn = document.querySelector('#btn');
const colorText = document.querySelector('.color');

const hex = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];

btn.addEventListener('click', () => {
let hexColor = "#";

for(let i = 0; i < 6; i++){
    const randomIndex = Math.floor(Math.random() * hex.length);
    hexColor += hex[randomIndex];
}

document.body.style.backgroundColor = hexColor;
colorText.textContent = hexColor;

});






