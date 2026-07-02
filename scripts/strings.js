"use strict";

//====================================
//    Strings in JavaScript
//====================================
// types of strings in js
// 1. single quote strings
// 2. double quote strings
// 3. template literal strings

/*====================================
    Creating strings
====================================*/
// let myStr = new String("Hello, World!");
// console.log(typeof myStr); // object

// 1. single quote strings
// let firstName = "John";
// let lastName = "Doe";
// const mySentence =
//   "Hello, my name is " +
//   firstName +
//   " " +
//   lastName +
//   ", and my dog's name is Ken";
// console.log(mySentence);

// const fullName = firstName + " " + lastName;
// console.log(fullName);

// 2. double quote strings
// let fullName1 = firstName + " " + lastName;
// console.log(fullName1);

// 3. template literal strings
// let fullName2 = `${firstName} ${lastName},
// and my dog's name is Ken`;
// console.log(fullName2);

/*====================================
       String properties
====================================*/
// length property
let str = "Hello World";
console.log(str.length);

//let str = 'Hello World';
const students = [
  "John",
  "Jane",
  "Joe",
  "Jill",
  "Ronald",
  "Jeniffer",
  "Dylan",
  "Judy",
  "Joan",
  "Judy",
];

// // How many students we have

let studentCount = students.length;
console.log(studentCount);

console.log(typeof students);

const myParagraph = `Module 1 – Introduction to the Web, Tools & Linux Command Line Basics
Objective: Set up the development environment and understand the basics of how the web works.
How websites work (Browsers, Servers, HTML, CSS, JS roles)
Installing a code editor (VS Code)
Setting up a project folder
Introduction to the Linux terminal
Opening the terminal
Basic navigation (pwd, ls, cd)
File operations (touch, mkdir, cp, mv, rm)
Viewing files (cat, less, nano)
Understanding HTML syntax: tags, attributes, nesting
First HTML file: <!DOCTYPE html>, <html>, <head>, <body>
Practical Exercise:
Create and open a project folder using Linux commands.
Build a basic HTML “Hello World” page.`;

// Given the string above, determine the number of words in the paragraph.
const words = myParagraph.split(" ");
const wordsCount = words.length;
console.log(wordsCount);

//Determine the number of sentenses in the paragraph.
const wordz = myParagraph.split(".");
console.log(wordz.length);

// Print the last word in the paragraph.

console.log(words[words.length - 1]);

// Print the first word in the paragraph.
console.log(words[0]);

/*====================================
       String methods
====================================*/
let sentence = "My name is ";

// 1. concat() - used to combine strings
const myName = "John";
const fullSentence = sentence.concat(myName);
console.log(fullSentence);

// Other ways of combining strings
// using template literals
const anotherFullSentence = `${sentence}${myName}`;
console.log(anotherFullSentence);

// using the plus operator
const yetAnotherFullSentence = sentence + myName;
console.log(yetAnotherFullSentence);

const myName1 = "John Brown";
const hereWeGo = sentence + myName1;
console.log(hereWeGo);

const firstName = "Dylan";
const lastName = "Smith";
const fullName = firstName + " " + lastName;
console.log(fullName);

// 2. charAt(index) - used to get the character at a specific index
console.log(sentence.charAt(-3));

// 3. indexOf(char/word) - used to get the index of a specific character
// returns -1 if the character is not found
console.log(sentence.indexOf("n"));

console.log(hereWeGo.indexOf("Brown"));

// 4. lastIndexOf(char/word) - used to get the last index of a specific character
console.log(fullSentence.lastIndexOf("n"));

// 5. at(index) - used to get the character at a specific index
// but it can accept -ve indexes
console.log(fullSentence.at(-4));

// 6. slice(startIndex, endIndex) - used to get a substring from a string
// returns a new string and it does not change the original string
// const slicedString = fullSentence.slice(0, 8);
// const slicedString = fullSentence.slice(-8)
const slicedString = fullSentence.slice(3, -4);
console.log(slicedString);
// const slicedString = fullSentence.slice(3);
console.log(fullSentence);

// 7. split( separator ) - used to split a string into an array
let splitedString = fullSentence.split(" ");
console.log(splitedString);
// const newSplitedString = splitedString.map(word =>`${word}  - has - ${word.length} letters`);
// console.log(newSplitedString);

// 8. substring(startIndex, endIndex) - used to get a substring from a string
// Doesn't accept negative indexes but it's similar to slice()
console.log(fullSentence.substring(1, 8));

// 9. toLowerCase() - used to convert a string to lowercase
const allLowerCase = fullSentence.toLowerCase();
console.log(allLowerCase);

// 10. toUpperCase() - used to convert a string to uppercase
const allUpperCase = fullSentence.toUpperCase();
console.log(allUpperCase);

// 11. trim() - used to remove whitespace from the beginning and end of a string
// This is useful specially when working with user input
const storyTellerBook =
  "           Understanding javascript: The story teller book way            ";
console.log(storyTellerBook.length);
const trimmedStoryTellerBook = storyTellerBook.trim();
console.log(trimmedStoryTellerBook);
console.log(trimmedStoryTellerBook.length);

//QN: Given a string of text, console.log the number of words in the string
const thinkAndGrowRich = `         Think and Grow Rich is a classic self-help book by Napoleon Hill, published in 1937. It outlines principles for achieving success and wealth, emphasizing the importance of a positive mindset and clear goals. The book includes 13 steps to riches, such as developing a strong desire, faith, and a plan to achieve your goals. Hill's philosophy has influenced many, and the book has sold millions of copies worldwide, making it a significant work in motivational literature.       `;

const arrayOfWords = thinkAndGrowRich.trim().split(" ");
// console.log('There are ' + arrayOfWords.length + ' words in the Story Teller Book'); // console.log('arrayOfWords.length);
console.log(`There are ${arrayOfWords.length} words in the Story Teller Book`); // console.log(`There are ${arrayOfWords.length} words in the Story Teller Book`); // console.log(`There are ${arrayOfWords.length + ' words in the Story Teller Book`);

// 12. trimStart() - used to remove whitespace from the beginning of a string
const storyTellerBook1 =
  "           Understanding javascript: The story teller book way            ";
console.log(storyTellerBook1.length);
const trimmedStoryTellerBook1 = storyTellerBook1.trimStart();
console.log(trimmedStoryTellerBook1);
console.log(trimmedStoryTellerBook1.length);

// 13. trimEnd() - used to remove whitespace from the end of a string
const storyTellerBook2 =
  "           Understanding javascript: The story teller book way            ";
console.log(storyTellerBook2.length);
const trimmedStoryTellerBook2 = storyTellerBook2.trimEnd();
console.log(trimmedStoryTellerBook2);
console.log(trimmedStoryTellerBook2.length);

// 14. replace() - used to replace the first occurrence of a substring in a string
const greeting = "Hello John John, how are you? john";
const newGreeting = greeting.replace("John", "Abaasi");
console.log(newGreeting);

// 15. repeatAll()
const allReplacedGreeting = greeting.replaceAll("John", "Abaasi");
console.log(allReplacedGreeting);

//Method 2
const allReplacedGreetingWithPattern = greeting.replace(/John/gi, "Abaasi");
console.log(allReplacedGreetingWithPattern);

// 16. startsWith() - used to check if a string starts with a specific substring
console.log(greeting.startsWith("Helloo"));

// 17. endsWith() - used to check if a string ends with a specific substring
console.log(greeting.endsWith("Helloo"));

// 18. padStart() - used to add a specified number of characters to the beginning of a string
const phoneNumber = "+25678912";
console.log(phoneNumber.padStart(20, "*"));
const phoneNumberArray = phoneNumber.split("8");
console.log(phoneNumberArray);
const paddedNum = phoneNumberArray[0].padEnd(20, "*");
const fullPhoneNumber = paddedNum + phoneNumberArray[1];
console.log(fullPhoneNumber);

// 19. padEnd() - used to add a specified number of characters to the end of a string
const newPhoneNumber = "+25678912";
console.log(newPhoneNumber.padEnd(20, "*"));

// 20. search() - used to search for a substring in a string
console.log(greeting.search("John")); // returns the index of the first occurrence of the substring, or -1 if the substring is not found

// 21. includes() - used to check if a string includes a specific substring
console.log(greeting.includes("Ronald"));

// 22. repeat() - used to repeat a string a specified number of times
const luckyNumber = "7";
console.log(luckyNumber.repeat(10));
