const display = document.querySelector('#display');
const clear = document.querySelector('#clr');
const submit = document.querySelector('#sub');

// CLEAR
clear.addEventListener('click', () => {
  display.textContent = '';
});

// DATA LOAD 
function data(n) {
  display.textContent += n;
}

// SUBMIT
submit.addEventListener('click', () => {
  try{
    display.textContent = eval(display.textContent);
  }catch (err) {
    display.textContent = 'ERROR';
  }
});

