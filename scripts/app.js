`use strict`;
/*==========================
         Comments
============================*/
// This is a comment
// Javascript uses both single line comments and block comments we use a( // )
// and we use (/* */)

// Example
/*
const str = "Hello World! My name is Daniel";
let secondStr = "Hello World! My name is Daniel";

console.log(str);
console.log(secondStr); 
*/

// RESERVED KEY WORDS INB JAVASCRIPT
// var - let - const - function, break - continue - return - if - else - for - while - if - else -   for - while ETC.

/*==========================
         Variables
============================*/
// let - const - var

// Var  Is old school and should never be used
// var //Never use var keyword
// const
//Always use const keyword whenever possible
// Const variable cannot be redeclared
// Const variable cannot be reasigned
// const age = 35;

// age = 24;

// console.log(age);

// let
// let variable can be redeclared
// let variable can be reasigned

//Constants can be declared using Uppercase letters
// for data that will not change/ fixed value.
const MAX_ACCOUNT_BALANCE = 5000000;
const ACCOUNT_NAME = "John Doe";

// Const can be declared using camelCase naming convention
// for data that will change/ dynamic value.
// let accountBalance = 830000;
// console.log(accountBalance);

// accountBalance += 1000000;
// accountBalance = accountBalance + 1000000;

// console.log(accountBalance);

// Naming Conventions for javascript variables
// camelCase
// PascalCase
// snake_case

/*===================================================
        Types of data in Javascript
====================================================*/
// Undefined
// Null
// Boolean
// Symbol
// String
// Number
// Object

// undefined
let x;
console.log(typeof x);

// null
let y = null;
console.log(typeof y);

y = "John";
console.log(typeof y);

// boolean
let z = true;
console.log(typeof z);

//Examples of true values
// Any number is a true value apart from zero (0)
// 'hello' Strings with any characters are also true values
// {}  Objects
// [] Arrays

//Examples of false values
// 0
// '' - empty string
// undefined
// null

// symbol
// const mySymbol = Symbol('my symbol')
// console.log(typeof mySymbol)

// const userId = Symbol('id')

// const user = {
// 	userName: 'Ronald K',
// 	email: 'donalds@gmail.com',
// 	[userId]: 24456,
// }

// user[userId] = 'Don12'
// console.log(user[userId])

// console.log(Object.keys(user))

// 1. Create two symbols with the exact same description
const id1 = Symbol("userId");
const id2 = Symbol("userId");

// Even with the same label, they are guaranteed to be unique
console.log(id1 === id2); // false

// 2. Use a symbol as a unique object key using square brackets []
const user = {
  name: "Alice",
  age: 28,
  [id1]: "SECRET_ID_12345", // Symbol-keyed property
};

// 3. Accessing the property requires the original symbol reference
console.log(user[id1]); // "SECRET_ID_12345"
console.log(user["userId"]); // undefined (strings don't match symbols)

// 4. Symbols are automatically hidden from standard loops and serialization
console.log(Object.keys(user)); // ["name", "age"]
console.log(JSON.stringify(user)); // '{"name":"Alice","age":28}'

// 5. If needed, you can still retrieve symbol keys explicitly
console.log(Object.getOwnPropertySymbols(user)); // [ Symbol(userId) ]

// Not a Number (NaN)
console.log(typeof NaN);

//Examples of true values
// Any number is a true value apart from zero (0)
// 'hello' Strings with any characters are also true values
let a = "         ";
console.log(a ? "true" : "false"); //
// {}  Objects
// [] Arrays

//Examples of false values
// 0
// '' - empty string
// undefined
// null
