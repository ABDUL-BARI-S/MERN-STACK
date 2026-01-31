// Introduction to Loops


// The for Loop
///E1
for ( let i=1; i<=5; i++){
    console.log(i);
}

//E2
for (let i = 1;i<=15;i+=2){
    console.log(i);
}

//E3
for (let i=2; i<=10;i++){
    console.log(i);
}

//E4
for (let i =1;i<10;i++){
    console.log(i*5);
}

//E5
for ( let i =10;i>=1;i--){
    console.log(i);
}
console.log("Blast off!");

// Infinite Loop
// for (let i = 1;i >=0;i++){
//     console.log(i);
// }

// Corrected Version

for (let i = 10;i >=0;i--){
    console.log(i);
}

// Nested for Loops
// for (let i =1;i<=outerLimit;i++){
//     for (let j  = 1;j<=innerLimit; j++){

//     }
// }

// Example 1
// Basic Nested Loop
for (let i=1;i<=3;i++){
    console.log(`OuterLoop: ${i}`);
    for(let j =1;j<=3;j++){
        console.log(`InnerLoop: ${j}`);
    }
}

// E2
for (let i=1;i<5;i++){
    let  row = "";
    for (let j =1;j<= 5;j++){
        row+= (i*j) + "\t";
    }
    console.log('-->',row);
}

//E3
for (let i =1; i<=5; i++){
    let pattern = "";
    for ( let j =1;j<=i;j++) {
        pattern+='* ';
    }
    console.log(pattern);
}

//E4
for (let row = 1;row<=4;row++){
    let line = '';
    for (let col =1; col<=4;col++){
        line+= `  (${row}, ${col}) `;
    }
    console.log(line);
}

// E5
for (let i = 5;i>=1;i--){
    let stars = '';
    for (let j =1;j<=i;j++){
        stars +="* ";
    }
    console.log(stars);
}

// then While Loop

//  let i =1;
//  while (condition){
    //Code to execute
    //updation i++
//  }

//E1
let i =1;
while(i<=5){
    console.log(i);
i++
}

//E2

let sum =0;
let num =1;
while(sum<50){
    sum+=num;
    console.log(`Added ${num}, sum is ${sum}`);
    num++;
}
console.log(sum);

//E3
// let password = "";
// let attempts = 0;
// while (password !== "secret123" && attempts <3){
//     password = prompt("Enter Password:");
//     attempts++;
//     if (password === 'secret123'){
//         console.log('Access Granted!');
//     } else if (attempts < 3){
//         console.log(`Wrong password.${ 3 - attempts} attempts remaining.`);

//     } else {
//         console.log("Access denied.To many attempts");
//     }
// }

//E4
let number = 1000;

while(number>1){
    number/=2;
    console.log(number);
}

//E5
let target = 1000; 
let power = 1 ;
let exponent = 0;

   while ((power <= target) ){
    exponent++; 
    power  = 2** exponent;
}

console.log(`2^${exponent} = ${power} is the first power of 2 greater than ${target}`);


// The do...while Loop
// do {

// }while ()

//E1
// let choice;
// do{1
//     console.log("MENU: 1. Play  2. Settings 3. Exit");
//     choice = prompt("Enter your choice:");
//     if(choice === '1'){
//         console.log("Starting Game....");
//     } else if (choice === '2'){
//         console.log("Opening Settings...");
//     }
// }while(choice !== "3");
// // console.log("GOODBYE!");

// //E2
// let roll;
// let attempts = 0;

// do{
//     roll = Math.floor(Math.random()*6) + 1;
//     attempts++;
//     console.log(`Roll ${attempts}: ${roll}`);
// } while(roll !== 6);
// console.log(`Got a 6 after ${attempts} attempts!`);

// //E3
// // let number1;
// // do{
// //     number1 = prompt("Enter a Positive Number:");
// //     number1 = Number(number1);

// //     if( number1 <= 0 || isNaN(number1)){
// //         console.log("Invalid input. Please enter a positive number");
// //     }
// // } while ( number1 <= 0 || isNaN(number1));
// // console.log(`You entered: ${number1}`);

// //E4
// let count = 0;
// do{
//     console.log(`Count: ${count}`);
//     count++;
// } while(count<0);

// // ATM Withdrawal 

// let balance = 100;
// do {
//   balance -= 20;
//   console.log(balance);
// }  while (balance > 50);

// //  break & continue 
// //E1
// for (let i = 1; i <= 50; i++) {
//   if (i % 7 === 0) {
//     console.log(i);
//     break;
//   }
// }

// // Example 2: continue skips 3
// for (let i = 1; i <= 5; i++) {
//   if (i === 3) continue;
//   console.log(i);
// }

// // Example 3: Search in array
// let fruits = ["apple", "banana", "orange"];
// for (let i = 0; i < fruits.length; i++) {
//   if (fruits[i] === "orange") {
//     console.log("Found");
//     break;
//   }
// }

// // Example 4: Print only even numbers
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 !== 0) continue;
//   console.log(i);
// }

// // Example 5: Stop loop early
// for (let i = 1; i <= 10; i++) {
//   if (i > 5) break;
//   console.log(i);
// }

// //  7. ITERATING OVER ARRAYS – 5 EXAMPLES

// // Example 1: Print elements
// let arr = [10, 20, 30];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// // Example 2: Sum of array
// let total = 0;
// for (let i = 0; i < arr.length; i++) {
//   total += arr[i];
// }
// console.log(total);

// // Example 3: Find max
// let max = arr[0];
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > max) max = arr[i];
// }
// console.log(max);

// // Example 4: Reverse print
// for (let i = arr.length - 1; i >= 0; i--) {
//   console.log(arr[i]);
// }

// // Example 5: Filter adults
// let ages = [12, 25, 17, 30];
// let adults = [];
// for (let i = 0; i < ages.length; i++) {
//   if (ages[i] >= 18) adults.push(ages[i]);
// }
// console.log(adults);

// //  8. FOR...OF LOOP – 5 EXAMPLES
// // Example 1: Print array values
// for (let v of arr) {
//   console.log(v);
// }

// // Example 2: Sum values
// let s = 0;
// for (let v of arr) {
//   s += v;
// }
// console.log(s);

// // Example 3: Iterate string
// for (let ch of "JS") {
//   console.log(ch);
// }

// // Example 4: Count vowels
// let count1 = 0;
// for (let ch of "Hello World") {
//   if ("aeiouAEIOU".includes(ch)) count++;
// }
// console.log(count);

// // Example 5: Nested for...of (2D array)
// let matrix = [[1, 2], [3, 4]];
// for (let row of matrix) {
//   for (let val of row) {
//     console.log(val);
//   }
// }

// //  9. PRACTICAL APPLICATION – 5 EXAMPLES

// // Example 1: Favorite movie guess (logic only)
// let movie = "Inception";
// let guessMovie = "";
// while (guessMovie !== movie) {
//   guessMovie = movie;
// }

// // Example 2: Number guessing logic
// let secret = 7;
// let g = 0;
// while (g !== secret) {
//   g = 7;
// }

// // Example 3: Word scramble
// let word = "code";
// let scrambled = word.split("").sort(() => Math.random() - 0.5).join("");
// console.log(scrambled);

// // Example 4: Rock Paper Scissors result check
// let player = "rock";
// let computer = "scissors";
// if (player === "rock" && computer === "scissors") {
//   console.log("Player wins");
// }

// // Example 5: Simple quiz
// let score = 0;
// let q = [{ q: "2+2", a: "4" }];
// for (let item of q) {
//   if (item.a === "4") score++;
// }
// console.log(score);

// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }

// for (let i = 1; i <= 15; i += 2) {
//   console.log(i);
// }

// for (let i = 2; i <= 10; i += 2) {
//   console.log(i);
// }

// for (let i = 1; i <= 10; i++) {
//   console.log(`5 x ${i} = ${5 * i}`);
// }

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// let i = 1;
// while (i <= 5) {
//   console.log(i);
//   i++;
// }

// let sum = 0;
// let num = 1;

// while (sum <= 50) {
//   sum += num;
//   num++;
// }
// console.log(sum);

// let count = 0;

// do {
//   console.log(count);
//   count++;
// } while (count < 1);

// for (let i = 1; i <= 100; i++) {
//   if (i % 7 === 0) {
//     console.log(i);
//     break;
//   }
// }

// for (let i = 1; i <= 5; i++) {
//   if (i === 3) continue;
//   console.log(i);
// }

// let colors = ["red", "green", "blue"];

// for (let i = 0; i < colors.length; i++) {
//   console.log(colors[i]);
// }

// let fruits = ["apple", "banana", "mango"];

// for (let fruit of fruits) {
//   console.log(fruit);
// }

// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += "* ";
//   }
//   console.log(row);
// }

// let secret = 7;
// let guess;

// while (guess !== secret) {
//   guess = Number(prompt("Guess number"));
//   if (guess < secret) console.log("Too low");
//   else if (guess > secret) console.log("Too high");
//   else console.log("Correct!");
// }

// Max of Array Elements
let numbers = [23,67,12,89,45,91,34];
let max = numbers[0];
for (let i =0; i<numbers.length; i++){
    if(numbers[i]>max){
        max = numbers[i];
    }
}
console.log(`Max Value is ${max}`);

// Reverse Order
let color = ['red','green','blue','yellow'];
console.log('Original Order:');
for ( i=0;i<color.length;i++){
    console.log(color[i]);
}

console.log('Reverse Order:');
for ( i = color.length-1;i>=0;i--){
    console.log(color[i]);
}


let ages = [12,25,17,30,15,40,19];
let adults = [];

for (let i =0; i<ages.length;i++){
    if (ages[i]>=18){
        adults.push(ages[i]);
    }
}
console.log(adults);


//2D Array Students Grades

let grades = [
    [85,90,78], // student 1 scores
    [92,88,95], // student 2 scores
    [76,82,80] // student 3 scores
];
for ( let student = 0; student<grades.length;student++){
    let sum = 0;
    for (let test = 0;test<grades[student].length;test++){
        sum +=grades[student][test];
    }
    let average = sum / grades[student].length;
    console.log(`Student ${1 + student} average :${average.toFixed(2)}`);
}

// Matrix Multiplication
let matrix1 = [[1,2],[3,4]];
let matrix2 = [[5,6],[7,8]];
let result = [];

for ( let i =0;i<matrix2.length;i++){
    result [i] = [];
    for (j=0;j<matrix2[i].length;j++){
        result [i][j] = matrix1[i][j] *  matrix2[i][j];
    }
}
console.log(result);
console.log(result[1][0]);
