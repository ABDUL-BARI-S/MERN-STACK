// // JS DAY 4.1 ADVANCED ARRAY METHODS
// //Section 1 Array slice() Method
// //Question 1
// let numbers = [10,20,30,40,50,60,70];
// let firstSlice = numbers.slice(2,5);
// let secondSlice =numbers.slice(5);
// console.log(numbers);
// console.log(firstSlice);
// console.log(secondSlice);

// //Q2
// let songs = ['song1','song2','song3','song4','song5','song6'];
// let morningPlaylist = songs.slice(0,3);
// let eveningPlaylist = songs.slice(4);
// let allSongs = songs.slice();  //Doubt negative indexing
// console.log(morningPlaylist);
// console.log(eveningPlaylist);
// console.log(allSongs);

// //S2 Advanced splice() usage
// // Q1
// let colors = ["red", "green", "blue", "yellow", "purple", "orange"];
// console.log(colors);
// let removed = colors.splice(2,2);
// console.log(removed);
// console.log(colors);
// //Q2
// let nums =  [1, 2, 3, 7, 8, 9] ;
// nums.splice(3,0,4,5,6);
// console.log(nums);

// //S3 Array sort() 
// //Q1
// let fruits = ["banana", "apple", "mango", "cherry", "orange"];
// fruits.sort();
// console.log('Sorted array :',fruits);
// let num = [5,10,1,100,25]; // Doubt how it is sorting
// num.sort();
// console.log(num);
// //Q2
// let scores = [78,92,85,88,95,73];
// scores.sort((a,b)=>a-b);
// console.log(scores);
// scores.sort((a,b)=>b-a);
// console.log(scores);

// //S4 Array join()
// //Q1
// let words = ["JavaScript", "is", "awesome"];
// let joined = words.join(" ");
// console.log(joined);
// let heifented = words.join("-");
// console.log(heifented);
// console.log(words);
// //Q2
// let dateArray = ['2024','12','25'];
// let dateFormat = dateArray.join("/");
// console.log(dateFormat);
// let heifedate = dateArray.join("-");
// console.log(heifedate);
// let time = ["14",'30','00'];
// let formatedTime = time.join(":");
// console.log(formatedTime);

// //S5 Array toString()
// let number = [1,2,3,4,5];
// console.log(typeof number); //object
// let joins = number.join();
// console.log(typeof joins); //string
// console.log(typeof number);
// let stringArray = number.toString();
// console.log(stringArray); 
// console.log(typeof stringArray);//string
// //Q2
// let grid =  [[1, 2], [3, 4], [5, 6]];
// let join_ =  grid.join();
// console.log(join_);
// let nestedArray = grid.toString();
// console.log(nestedArray);
// //S6 Array() Constructor
// // Q1
// let a1 = new Array();
// let a2 = new Array(5);
// let a3 = new Array(10, 20, 30);

// console.log(a1, a1.length);
// console.log(a2, a2.length);
// console.log(a3, a3.length);

// //Q2
// let arr = new Array(4);
// arr[0] = "a";
// arr[1] = "b";
// arr[2] = "c";
// arr[3] = "d";

// console.log(arr);

// let arr2 = ["a", "b", "c", "d"];
// console.log(arr2);


// //S7 Array .isArray()

// //Q1
// console.log(Array.isArray([1,2,3]));
// console.log(Array.isArray("hello"));
// console.log(Array.isArray(123));
// console.log(Array.isArray({name:"John"}));

// //Q2
// let data = [1, 2, 3];

// if (Array.isArray(data)) {
//   console.log("It's an array with", data.length, "elements");
// } else {
//   console.log("Not an array");
// }

// data = "hello";

// console.log(Array.isArray(data) ? "Array" : "Not an array");

// //S8 Multi Dimension Array
// //Q1
// let matrix = [
//   [11, 22, 33],
//   [44, 55, 66],
//   [77, 88, 99]
// ];

// console.log(matrix[0][2]);
// console.log(matrix[2][0]);
// console.log(matrix[1][1]);

// matrix[1][1] = 50;
// console.log(matrix);
// //Q2
// let seats = [
//   ["Alice", "Bob", "Charlie"],
//   ["David", "Eve", "Frank"]
// ];

// console.log(seats[0][1]);
// console.log(seats[1][2]);

// let temp = seats[0][0];
// seats[0][0] = seats[1][2];
// seats[1][2] = temp;

// console.log(seats);

// //S9 Multi dimension
// //Q1
// let grades = [
//   ["John", 85, 90, 88],
//   ["Sarah", 92, 88, 95],
//   ["Mike", 78, 85, 80]
// ];

// console.log(grades[0][2]);
// console.log(grades[1][0]);

// let total = grades[2][1] + grades[2][2] + grades[2][3];
// console.log(total);

// //Q2
// let game = [
//   ["X", "O", "X"],
//   ["O", "X", "O"],
//   ["O", "X", "X"]
// ];

// console.log(game[0][0]);
// console.log(game[1][1]);

// game[2][2] = "O";

// game.forEach(row => console.log(row));

// //S10 Array Length
// let items = [10, 20, 30, 40, 50];
// console.log(items.length); //5

// items.length = 3;
// console.log(items);
// console.log(items[4]);

// //Q2
// // let numbers1 = [1, 2, 3];
// // numbers1[10] = 99;

// // console.log(numbers1);
// // console.log(numbers1.length);
// // console.log(numbers1[5]);

// // //S11
// // // Combining Multiple Array Methods
// // let words1 = [ " hello   ", " WORLD "," JavaScript "];
// // // words1.trim();
// // // console.log(words1);
// // let first = words1[0].trim();
// // console.log(first);
// // let second = words1[1].trim();
// // let third = words1[2].trim();
// // let refreshedArray = [first,second,third];
// // console.log(refreshedArray);
// // refreshedArray.sort();
// // console.log(refreshedArray);

// // //Q2
// // let morningTask = ["Exercise","Breakfast","Study"];
// // let eveningTask = ["Dinner","Reading","Sleeping"];
// // let combined = morningTask.concat(eveningTask);
// // combined.splice(3,0,"Lunch");
// // combined.sort()
// // console.log(combined);

// // //S12
// // // Q1
// // let original = [1,2,3,4,5];
// // let Reference = original;
// // let copy = original.slice();
// // Reference[0] = 99;
// // copy[0] = 88;
// // console.log(original);
// // console.log(Reference);
// // console.log(copy);

// // //Q2
// // let color = ["red","green","blue"];
// // let palette1 = color;
// // let palette2 = color;
// // palette1.push("yellow");
// // console.log(color);
// // console.log(palette1);
// // console.log(palette2);

// //S13
// //Q1
// // let numbers = [10,20,30,40,50];
// // let removed = numbers.shift();
// // numbers.push(removed);
// // console.log(numbers);
// // removed = numbers.shift();
// // numbers.push(removed);
// // console.log(numbers);

// //Q2

// let items = ["apple", "banana", "cherry", "date", "banana"] ;
// let banIndex = items.indexOf("banana");
// console.log(banIndex);
// items.splice(banIndex,1);
// console.log(items);
// console.log(items.includes("banana"));

// //14 Working with Arrays Safely
// //Q1
let data = [5,10,15,20,25];
let index = 2;
if (index < data.length)
{
  console.log(data[index]);
} else {
  console.log("Index out of bounds");
}

//Q2
let input = [1,2,3];
console.log(Array.isArray(input));
console.log(input.length);
if (Array.isArray(input) && input.length > 0)
{
  console.log(input[0]);
} 

//Practical Array Application
// Q1
let cart = [];
cart.push("Laptop","Mouse","Keyboard");
console.log(cart);
console.log(cart.length);
let removedItems = cart.pop();
console.log(cart.join(",")); 

//Q2
let 
highScores = [150, 200, 180, 220, 190];
highScores.sort((a,b)=>b-a);
console.log(highScores);
console.log(highScores[0]);
let top3 = highScores.slice(0,3);
console.log("Top 3 Scores :",top3.join(" | "));

//S16
//Q1
let allScores = [85, 92, 78, 95, 88, 73, 90];
let copy = allScores.slice();
copy.sort((a,b)=>a-b);
console.log(copy);
copy.shift();
copy.pop();
let last = copy[copy.length-1];
console.log(last);
console.log(copy.indexOf(last));
console.log(copy[0]);
let average = (copy[0]+copy[1]+copy[2]+copy[3]) / copy.length;
console.log(average);
console.log(copy);
console.log(allScores);

//Q2
// let tasks = ["Task1","Task2","Task3","Task4"];
// let removed = tasks.shift();
// tasks.push(removed);
// tasks.splice(1,0,"Task2.5");
// tasks.splice(2,1);
// console.log("1",tasks[0],'2.',tasks[1],'3.',tasks[2],'4.',tasks[3]);


//S17 Array Edge Case
//Q1
let numbers = [1,10,2,20,3,30];
// let sortedArray = [numbers[0],numbers[2],numbers[4],numbers[1],numbers[3],numbers[5]];
numbers.sort();
console.log(numbers);
numbers.sort((a,b)=>a-b);
console.log(numbers);
// The diffrence is because the .sort() method sorts it as a string and sort function sorts its as number.

//Q2
let sparse = [1,,,,,4,,6];
console.log(sparse.length);
console.log(sparse[2]);
sparse.push(7);
console.log(sparse,sparse.length);
sparse.splice(1,4,);
console.log(sparse);

