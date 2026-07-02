"use strict";
// concat mthd

const firstName = "Billy";
const lastName = " Brown";

const fullName = firstName.concat(lastName);
console.log(fullName);

const myName = firstName + lastName;
console.log(myName);

const myName1 = `${firstName}${lastName}`;
console.log(myName1);

const lang = "JavaScript";

console.log(lang.charAt(0));

console.log(lang.at(-1));

const word = "Banana";
const findA = word.indexOf("a");
console.log(findA);

const lastA = word.indexOf("a", -1);
console.log(lastA);

const extract1 = lang.slice("Script");
console.log(extract1);
const extract2 = lang.substring("Script");
console.log(extract2);

const test = "HELLO world";
const test1 = test.toLowerCase();
console.log(test1);

const Ucase = "HELLO world";
const low1 = Ucase.toUpperCase();
console.log(low1);

const now = " Learn JS ";
const trimS = now.trimStart();
const trimE = now.trimEnd();
const trimA = now.trim();

console.log(trimA, trimE, trimS);

const sentence = "The dog is barking";
const Resentence = sentence.replace("dog", "cat");
console.log(Resentence);

const rere = sentence.replaceAll("dog", "dog dog dog");
console.log(rere);

const myCheck1 = lang.startsWith("Java");
const myCheck2 = lang.endsWith("Script");
const myCheck3 = lang.includes("Script");

console.log(myCheck1, myCheck2, myCheck3);

const fruits = "apple,banana,orange";
const skewd = fruits.split(" ");
console.log(skewd);

const learn = "Learning JavaScript is fun";
const hmat = learn.split(" ");
const wordsCount = hmat.length;

console.log(wordsCount);

const cool = "Coding is powerful";
console.log(cool[cool.length - 1]);

const sentence0 = "Coding is powerful";
const words0 = sentence0.split(" ");

for (const word of words0) {
  console.log(word, word.length);
}

const myName0 = "Samuel Muwanguzi";
const init = myName0.split(" ");

for (const myname of init) {
  console.log(myname, myname.length);
}

const phoneNumber = "78912";
const paddedNum = phoneNumber.padStart(8, 0);
console.log(paddedNum);

const IDno = "ID123";
console.log(IDno.padEnd(10, "*"));

const statement = "I am doing JS";
console.log(statement.repeat(10));

const creditCardNo = "1234567812345678";
const creditCardNoArray = creditCardNo.split("");
console.log(creditCardNoArray);

const paddedNo = creditCardNoArray[0].padStart(12, "8");
console.log(paddedNo);

const cardNumber = "1234567812345678";
const last4 = cardNumber.slice(-4);
const masked = "*".repeat(cardNumber.length - 4) + last4;

console.log(masked); // ************5678
