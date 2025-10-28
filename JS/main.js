// const mango = document.createElement('div');
// mango.textContent = 'Mango';
// document.body.appendChild(mango);
// document.body.append('Hello World');

let people = ['Ali', 'Vali', 'Sami', 'Gani'];

localStorage.setItem('people', JSON.stringify(people));

let storedPeople = localStorage.getItem('people');
let parsedPeople = JSON.parse(storedPeople);
console.log(parsedPeople);