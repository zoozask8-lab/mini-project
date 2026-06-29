
const buton = document.querySelector('.myBtn');
const myInput = document.querySelector('.myInput');
const ulList = document.querySelector('.ulLi');
const del = document.querySelector('.del');

buton.addEventListener('click', (event) => {
    event.preventDefault();

    let text = myInput.value;

    let container = document.createElement('div');
    container.classList.add('contain');
    let content = document.createElement('li');
    let btnDel = document.createElement('button');
    btnDel.classList.add('del-text');
    btnDel.type = 'button';
    let btnTick = document.createElement('button');
    btnTick.classList.add('tick-text');
    btnTick.type = 'button';

    if(!text.trim()){
        myInput.value = '';
       return;
    }

    myInput.value = '';

    let isDone = false;
    btnTick.innerText = '✅';
    btnTick.onclick = function() {
        content.classList.toggle('complete');
    }

    btnDel.innerText = '⛔';
    btnDel.onclick = function() {
        container.remove();
    };


    content.innerText = text;

    container.appendChild(content);
    container.appendChild(btnTick);
    container.appendChild(btnDel);
    
    ulList.appendChild(container);
    
    console.log(text);
});

del.addEventListener('click', (event) => {
    event.preventDefault();

    const AllItem = ulList;

    if(AllItem){
       ulList.innerHTML = '';
    }
});



















