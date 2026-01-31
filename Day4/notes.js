// //1.Introduction to methods
// //example 1
// console.log("Hello World");
// // example 2
// // alert("Welcome to JavaScript");
// //example 3
// let text = "Javascript";
// text.toUpperCase();
// // example 4
// let message = " hello ";
// let cleaned = message.trim();
// console.log(cleaned); //hello
// //example 5
// let word = "Mountain";
// word.slice(0,5);
// console.log(word);

// //2.The .trim() Method
// // syntax : string.trim()
// //e1
// let username = "  coding_wizard ";
// let clean = username.trim();
// console.log(clean);
// //e2
// let email = " user@example.com ";
// let cleanEmail = email.trim();
// console.log(cleanEmail);
// //e3
// let text1 = " hello world ";
// console.log(text1.trim()); // hello world
// // only trailing and leading spaces removed
// // e4
// let original = '   test ';
// let trimmed = original.trim();
// console.log(original);
// console.log(trimmed);
// //e5
// let input = "  ";
// console.log('empty string:',input.trim());

// //STrings are immutable
// // e1 string methods return new strings
// let greeting = "hello";
// greeting.toUpperCase();
// console.log(greeting);

// // e2 Must store the result
// let message1 = "javascript";
// let upper = message1.toUpperCase();
// console.log(message1);
// console.log(upper);
// // e3 cannot change individual chars
// let word1 = "cat";
// word1[0] = "b";
// console.log(word1);
// //e4 multiple operations create multiple strings
// let text2 = " HELLO ";
// let result = text2.trim().toLowerCase();
// console.log(text);
// console.log(result);

// // e5 Concatenation creates new String
// let first = "Hello";
// let Second = " World";
// let combined = first + Second;
// console.log(first);
// console.log(combined);
// // 4.Case Convertion method
// // e1 Converting to toUpperCase
// let msg = "JavaScript is Fun";
// console.log(msg.toUpperCase());
// //e2 converting to lower
// let shout = "STOP YELLING";
// console.log(shout.toLowerCase());
// //e3 comparing user input
// let userInput = "YeS";
// if(userInput.toLowerCase() === "yes"){
//     console.log("User agreed");  
// }
// //e4 Mixed case conversion
// let mixed = "HeLLo WoRLd";
// console.log(mixed.toLowerCase());
// console.log(mixed.toUpperCase());
// //e5 Working with email address
// let email2 = "User@EXAMPLE.COM";
// console.log(email2.toLowerCase());

// //5.Strings Methods with Arguments-indexOf()
// // e1 Finding a character
// let str = "Hello World";
// console.log(str.indexOf("W"));
// console.log(str.indexOf('o'));
// // e2 Finding a substring
// let sentence = "I love JavaScript";
// console.log(sentence.indexOf("love"));
// console.log(sentence.indexOf("Java"));
// //e3 character not found
// let text_ = "Hello World";
// console.log(text_.indexOf('z'));
// //e4 Case Sensitivity
// let word_ = "JavaScript";
// console.log(word.indexOf("java"));
// console.log(word.indexOf("Java"));
// //e5 Checking if substring exists
// let messagef = "Welcome to coding";
// if (messagef.indexOf("coding") !== -1){
//     console.log("Found the word coding"); 
// }
// //6.Method Chaining

// // e1 Basic chaining
// let mssg  = " hello ";
// let reslt = mssg.trim().toUpperCase();
// console.log(reslt); 
// // e2 Three methods chained
// let inputm = " JAVASCRIPT ";
// let cleaninput  = inputm.trim().toLowerCase().slice(0,4);
// console.log(cleaninput);
// //e3 Complex Chaining
// let textIs = " Hello World ";
// let output = textIs.trim().toUpperCase().replace("HELLO","HI");
// console.log(output);
// //e4 Order matters in chaining
// let wrd = "javascript";
// console.log(wrd.slice(0,4).toUpperCase());
// console.log(wrd.toUpperCase().slice(0,4));

// //7.Slicing Strings
// // e1 Basic Slicing
// let wrds = "Mountains";
// console.log(wrds.slice(0,5));
// console.log(wrds.slice(5));
// //e2 Extracting middle portion
// let prog = "JavaScript";
// console.log(prog.slice(4,10));
// //e3 Slicing from an index to end
// let messaged = "Hello World";
// console.log(messaged.slice(6));
// // e4 using negative indices
// let lang = "JavaScript";
// console.log(lang.slice(-6));
// console.log(lang.slice(0,-6));
// // e5 Getting first and last character
// let namee = "Alexander";
// console.log(namee.slice(0,1));
// console.log(namee.slice(-1));

// //8.Replacing Strings

// // e1 replacement basic
// let fruit = "I love apple pie";
// console.log(fruit.replace("apple","cherry"));
// // e2 case sensitivity
// let mesg = "Hello hello HELLO";
// console.log(mesg.replace("hello","hi"));

// //9.Intro to arrays
// //e1 Creating a simple array
// let colors = ["red","green", "blue"];
// console.log(colors);
// ///e2 accesing array elements
// let frui = ["apple","banana","mango"];
// console.log(frui[0], "\\",frui[2]);
// // e3 array with difrent data types
// let mixedd = ["Hello",45,true,3.14];
// console.log(mixedd[1],"//",mixedd[3]);
// // 10.Arrays are mutable
// let fruits = ["apple","banana","mango"];
// fruits[0] = "pineapple";
// console.log(fruits);
// // example Updating based on condition
// let scores = [85,90,75,88];
// if(scores[2]<80){
//     scores[2]=80;
// }
// console.log(scores);


// 11.Basic Array Methods
// .push .pop .unshift .shift
// .push()
// let  fruits = ["apple", "banana"];
// fruits.push("mango"); // ["apple","banana","mango"]
// console.log(fruits);
// // .pop()
// let colors = ["green","red","blue"];
// let removed = colors.pop();// ["green","red"]
// console.log(removed);
// console.log(colors);
// // .unshift()
// let numbers = [2,3,4];
// numbers.unshift(1);
// console.log(numbers); // [1,2,3,4]

// // combining multiple operations
// let stack = [1,2,3];
// stack.push(4);
// stack.push(5);
// stack.pop();
// stack.unshift(0);
// console.log(stack);

//11.Search and Merge Methods

//using indexOf()
// let fruits = ["apple","banana","mango"];
// console.log(fruits.indexOf("banana"));
// console.log(fruits.indexOf("grape"));


// // using includes
// let colors = ["red","green","blue"];
// console.log(colors.includes("green"));
// console.log(colors.includes("yellow"));

// //Concat()
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// combined = arr1.concat(arr2);
// console.log(combined);

// // reverse()
// numbers = [1, 2, 3, 4, 5];
// numbers.reverse();
// console.log(numbers);

// //Combining methods
// items = ["a", "b", "c"];
// let moreItems = ["d", "e"];
// let all = items.concat(moreItems);
// console.log(all.includes("c"));
// console.log(all.indexOf("d"));


// 13. The .splice() Method
// Example 1: Inserting elements
// let months = ["Jan", "March", "April"];
// months.splice(1, 0, "Feb");
// console.log(months);

// // Example 2: Removing elements
// colors = ["red", "green", "blue", "yellow"];
// colors.splice(2, 1);
// console.log(colors);

// // Example 3: Replacing elements
// fruits = ["apple", "banana", "mango"];
// fruits.splice(1, 1, "orange");
// console.log(fruits);

// Example 4: Removing and adding multiple elements
numbers = [1, 2, 5, 6];
numbers.splice(2, 0, 3, 4);
console.log(numbers);

// Example 5: Removing multiple elements
items = ["a", "b", "c", "d", "e"];
items.splice(1, 3);
console.log(items);


// 14. Array References
// Example 1: Arrays comparison
console.log([1, 2] == [1, 2]);
console.log([1, 2] == [1, 2]);

// Example 2: Copying a reference
arr1 = [1, 2, 3];
arr2 = arr1;
arr2[0] = 99;
console.log(arr1);
console.log(arr2);

// Example 3: Same reference
colors = ["red", "green"];
let palette = colors;
palette.push("blue");
console.log(colors);
console.log(palette);

// Example 4: Comparing references
let a = [1, 2, 3];
let b = a;
console.log(a === b);
let c = [1, 2, 3];
console.log(a === c);

// Example 5: Independent arrays
let originalArr = [1, 2, 3];
let copy = [1, 2, 3];
copy[0] = 99;
console.log(originalArr);
console.log(copy);

// 15. Nested Arrays
// Example 1: Basic nested array
let grid = [[1, 2], [3, 4]];
console.log(grid[0]);
console.log(grid[0][1]);

// Example 2: Tic-tac-toe board
let board = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["O", "X", "X"]
];
console.log(board[0][0]);
console.log(board[2][2]);

// Example 3: Student grades
let grades = [
    ["Alice", 85, 90, 92],
    ["Bob", 78, 88, 84],
    ["Charlie", 92, 95, 88]
];
console.log(grades[0][0]);
console.log(grades[1][2]);

// Example 4: Modifying nested arrays
let matrix = [[1, 2], [3, 4]];
matrix[0][1] = 20;
console.log(matrix);

// Example 5: Complex nested structure
let data = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(data[1][1]);
console.log(data[2][0]);















