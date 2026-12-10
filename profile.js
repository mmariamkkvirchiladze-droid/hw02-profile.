//profile.js is my profile card
const myName = "Mariami";
const myBirthYear = 1995;
let thisYear = 2026;
let myAge = thisYear - myBirthYear;
let isStudent = true;
let isSecondtaskDone = false;

console.log(`Hello, My name is ${myName} and I am ${myAge} years old. \nMy status of being student is - ${isStudent}`)
console.log("Type of my age is - " + typeof myAge);
console.log("Type of my name is - " + typeof myName);
console.log("Type of my status is - " + typeof isStudent);
console.log(`Is my second task done yet? ${isSecondtaskDone}`);
isSecondtaskDone = true;
console.log(`Is my second task done now? ${isSecondtaskDone}.`);