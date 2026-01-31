// JS day 8
// Modern javascript Features
// 1. The "this" keyword
/*In JavaScript, 
 this is a special keyword that refers to the object that is currently executing the code. Think of it
 like the word "My" in conversation - its meaning changes based on who is speaking */

 // E1

 const student = {
    name:'Alice',
    eng:95,
    math:93,
    phy:97,
    getavg (){
        let avg = (this.eng + this.math + this.phy) / 3;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
 };

 student.getavg();

 //E2
 const account = {
    holder:'Sarah',
    balance:10000,
    deposit(amount){
        this.balance = this.balance + amount;
        console.log("Balance Incremented! =>",`${this.balance}` );
    },
    withdrawn (amount){
        this.balance  = this.balance - amount;
        console.log("Balance Decremented! =>", `${this.balance}`);
    }
 };

 
 account.withdrawn(7000);


 // E3 Shopping Cart

 const cart = {
    items:['Apple','Banana'],
    total:2,
    addItems(item){
        this.items.push(item);
        this.total = this.items.length;
    console.log(`Added ${item}, Total items: ${this.total}`);   
 }
 };

 cart.addItems('Pineapple');
 cart.items.splice(0,1,"Peaches");
 console.log(cart);

 // Exceptions Handling

 // E1
 console.log("Start of the program");

 try{
    console.log(undefinedVariable);
 } catch(error){
    console.log("Caught an Error:Var not found");
 }
 console.log('Program Continues');

 //E2 Division error
 function divide (a,b){
    try {
        if ( b==0){
            throw 'Cannot divide by zero';
        }
        return a / b;
    } catch ( err){
        console.log('Error:',err);
        return null;
    }
 }

 console.log(divide(10,2));
 console.log(divide(10,0));

 //Arrow Functions

/* Arrow functions (=>) are a shorter, cleaner way to write functions. They were introduced in ES6 (modern
 JavaScript)*/

 const sum = (a,b) => {
 return a +b;
 }

 console.log(sum (9,7));

 //E1 Basic Arrow function
 const greet = (name) => {
    return `Hello , ${name}`;
 };

 console.log(greet ('Bari'));

 // E2 Implicit Return
 const square = n => n*n;

 console.log(square(5));

 //E3 no () Needee
 const double = num => num*2;
 console.log(double(10));

 // E4 Array Methods with Arrow fns
 let numbers = [1,2,3,4,5];
 let doubled = numbers.map(num => num*2);
 console.log(doubled);
 console.log(numbers);

 let evens = numbers.filter(num => num % 2 === 0);
 console.log(evens); // New Array it returns 
 console.log(numbers);

 //4. Timing Events

 //E1
//  console.log("Starting....");

//  setTimeout(() => {
//     console.log('This appers after 3 seconds');
//  },3000);
//  console.log('Counting...');

 // E2 Delayed Greeting
//  function greetUser(name){
//     setTimeout(() => {
//         console.log(`Welcome back, ${name}`);
//     },2000);
//  }

//  greetUser ("Abdul Bari");


 // setInterval ()

 //E3
//  let count = 0;
 
//  let id = setInterval (() => {
//     count++;
//     console.log(`Count ${count}`);
//     if (count === 5){
//         clearInterval (id);
//         console.log('Counter stopped!');
//     }
//  },1000);

 // Clock Display
//  let seconds = 0;
//  let abdul = () => {
//     seconds++;
//      console.log(`Elapsed time: ${seconds} seconds`);
//     if (seconds === 5){
//         clearInterval(id);
        
    
//     }
   
//  }
 
// let id =  setInterval(abdul,1000);

// stopping Interval
// let intervalId = setInterval(() => {
//     console.log("Repeating message...");
// },2000);

// setTimeout(() => {
//     clearInterval(intervalId);
//     console.log('Interval stopped!');
// },10000);

// // 5. this with Arrow functions


// const student1 = {
// name:'Alex',
// marks:95,
// getName: function(){
//    return this.name;
// },
// getMarks: () => {
//    return this.marks;
// }
// };

// console.log(student.getName);
// console.log(student.getMarks());



//E2 Arrow Functions in callback
// const user = {
//    name:'Sarah',
//    greet : function(){
//       setTimeout (function(){
//          console.log(`Hello ${this.name}`); //undefined
//       },1000);
//    }
// }

// user.greet();

//E3

// const user = {
//    name:'Sarah',
//    greet: function(){
//       setTimeout(() => {
// console.log(`Hello ${this.name}`); //Works!
//       },1000);
//    }
// };

// user.greet();


// try and catch 
function add (a,b){
    try {
    if ( typeof a === "string" || typeof b === "string" ){
     
  throw new Error ('Cannot add Strings');
      }
   return a + b;
} catch (error){
   console.log('Error:',error);
} 
} 
  


console.log(add (9,9));
console.log(add( 'je',9));