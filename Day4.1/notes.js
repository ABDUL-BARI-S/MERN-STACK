// Advanced Array Methods 
// 1. Array slice()
// let numbers = [1, 2, 3, 4, 5];
// let sliced = numbers.slice(1, 4);
// console.log(sliced);     // [2, 3, 4]
// console.log(numbers);   // [1, 2, 3, 4, 5]

// let fruits = ["apple", "banana", "mango", "orange", "grape"];
// console.log(fruits.slice(2)); // ["mango", "orange", "grape"]

// let colors = ["red", "green", "blue", "yellow"];
// console.log(colors.slice(0, 2)); // ["red", "green"]

// let letters = ["a", "b", "c", "d", "e"];
// console.log(letters.slice(-2)); // ["d", "e"]

// let original = [10, 20, 30];
// let copy = original.slice();
// copy[0] = 99;
// console.log(original); // [10, 20, 30]
// console.log(copy);     // [99, 20, 30]


// 2. Array splice()

// let colors = ["red", "green", "blue", "yellow"];
// let removed = colors.splice(1, 2);
// console.log(removed); // ["green", "blue"]
// console.log(colors);  // ["red", "yellow"]

// let numbers = [1, 2, 3, 4, 5];
// numbers.splice(1, 3, 10, 20, 30);
// console.log(numbers); // [1, 10, 20, 30, 5]

// let arr = [1, 5];
// arr.splice(1, 0, 2, 3, 4);
// console.log(arr); // [1, 2, 3, 4, 5]

// let items = ["a", "b", "c", "d", "e"];
// items.splice(-2, 2);
// console.log(items); // ["a", "b", "c"]

// 3.Array sort()
// let fruits = ["banana", "apple", "mango"];
// fruits.sort();
// console.log(fruits); // ["apple", "banana", "mango"]

// let numbers = [10, 5, 40, 25, 1000];
// numbers.sort();
// console.log(numbers); // [10, 1000, 25, 40, 5]

// let scores = [85, 92, 78, 95];
// scores.sort((a, b) => a - b);
// console.log(scores); // [78, 85, 92, 95]

// 4.Array join()
// let colors = ["red", "green", "blue"];
// console.log(colors.join()); // "red,green,blue"

// let words = ["Hello", "World"];
// console.log(words.join(" ")); // "Hello World"

// let date = ["2024", "12", "25"];
// console.log(date.join("-")); // "2024-12-25"

// let letters = ["J", "a", "v", "a"];
// console.log(letters.join("")); // "Java"

// Array toString()

// let nums = [1, 2, 3];
// console.log(nums.toString()); // "1,2,3"

// let nested = [[1, 2], [3, 4]];
// console.log(nested.toString()); // "1,2,3,4"

// Array Constructor 
// let arr1 = new Array();
// console.log(arr1); // []

// let arr2 = new Array(5);
// console.log(arr2.length); // 5

// let arr3 = new Array(1, 2, 3);
// console.log(arr3); // [1, 2, 3]

//Array .isArray()
// let data = [1, 2, 3];
// console.log(Array.isArray(data)); // true

// console.log(Array.isArray("hello")); // false

// 8.Multi Dimensional Array

// let grid = [
//   [1, 2, 3],
//   [4, 5, 6]
// ];
// console.log(grid[1][2]); // 6

// let students = [
//   ["Alice", [85, 90]],
//   ["Bob", [78, 88]]
// ];
// console.log(students[1][1][0]); // 78

// 9. Array Length 

// let arr = [10, 20, 30];
// console.log(arr.length); // 3

// arr.length = 2;
// console.log(arr); // [10, 20]

// arr.length = 5;
// console.log(arr); // [10, 20, empty × 3]

// 10. Combining Methods

// let scores = [85, 92, 78, 95, 88];
// let top3 = scores.sort((a, b) => b - a).slice(0, 3);
// console.log(top3); // [95, 92, 88]


// Copy vs Reference

// let a = [1, 2, 3];
// let b = a;
// b[0] = 99;
// console.log(a); // [99, 2, 3]

// let x = [1, 2, 3];
// let y = x.slice();
// y[0] = 99;
// console.log(x); // [1, 2, 3]

// 12. Pratical Examples

// Shopping Cart
let cart = [];

cart.push("Laptop");
cart.push("Mouse");
cart.push("Keyboard");

console.log("Cart items:", cart.length);
console.log("Items:", cart.join(", "));

// Playlist
let playlist = ["Song1", "Song2", "Song3"];

console.log("Now playing:", playlist[0]);

let played = playlist.shift();

console.log("Played:", played);
console.log("Remaining:", playlist);


// Score Tracker
let scores = [150, 200, 180, 220, 190];

scores.sort((a, b) => b - a);

console.log("High score:", scores[0]);
console.log("Top 3:", scores.slice(0, 3));


// Task list
let tasks = ["Buy groceries", "Clean room", "Study JavaScript"];

console.log("Total tasks:", tasks.length);

let completed = tasks.splice(1, 1);

console.log("Completed:", completed[0]);
console.log("Remaining tasks:", tasks);

// Contact List

let contacts = [];

contacts.push("Alice: 1234567890");
contacts.push("Bob: 9876543210");
contacts.push("Charlie: 5555555555");

let found = contacts[contacts.indexOf("Bob: 9876543210")];

if (found) {
    console.log("Found contact:", found);
}


