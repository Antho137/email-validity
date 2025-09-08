let output = document.querySelector('.output');
let userEmail = document.querySelector('input');
const button = document.querySelector('button');

let emailPattern = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/g;

button.addEventListener('click', () => {
    let response = '';
    const newEmail = userEmail.value;
    const validity = emailPattern.test(newEmail);
    if (!validity) {
        response = 'Email entered is not valid!';
        output.style.color = 'white';
        output.style.backgroundColor = 'red';
    } else {
        response = 'Email entered is valid!';
        output.style.color = 'white';
        output.style.backgroundColor = 'green';
    }
    userEmail.value = '';
    output.textContent = response;
    userEmail.focus();
});