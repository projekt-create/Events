const Input = document.querySelector(".input");
const box = document.querySelector(".box");
const event_key = document.querySelector(".event_key");
const key_code = document.querySelector(".key_code");
const Description = document.querySelector(".Description");
const Body = document.querySelector("body");

window.addEventListener('keyup', (e) => {
    e.preventDefault();

    if (e.key == "Backspace") {
        event_key.innerHTML = "(Backspace)";
        key_code.innerHTML = e.keyCode;
        Description.innerHTML = e.code;
    }else if(e.keyCode == 32){
        event_key.innerHTML = "(Space)";
        key_code.innerHTML = e.keyCode;
        Description.innerHTML = e.code;
    }else{
        event_key.innerHTML = e.key;
        key_code.innerHTML = e.keyCode;
        Description.innerHTML = e.code;
    }

    if (e.key == "Backspace") {

    }else if (e.keyCode == 32){

    }else{
        Input.value += e.key;
    }

    if (e.key == "Backspace") {
        Input.value = "";
    }

    if (Input.value.trim() == ''){
        Body.style.backgroundColor = 'white';
    }else if (Input.value.trim() == 'blue'){
        Body.style.backgroundColor = 'blue';
    }else if(Input.value.trim() == 'red'){
        Body.style.backgroundColor = 'red';
    }else if(Input.value.trim() == 'green'){
        Body.style.backgroundColor = 'green';
    }else if(Input.value.trim() == 'yellow'){
        Body.style.backgroundColor = 'yellow';
    }else if(Input.value.trim() == 'black'){
        Body.style.backgroundColor = 'black';
    }

    if (Input.value.trim() == 'time'){  
        const Time = document.createElement('div');
        Time.classList.add('Time');
        Time.innerHTML = new Date().toLocaleTimeString();
        Time.style.fontSize = '50px';
        Time.style.fontWeight = '600';
        Body.appendChild(Time);
    }else{
        const Time = document.querySelector('.Time');
        Body.removeChild(Time);
    }
});