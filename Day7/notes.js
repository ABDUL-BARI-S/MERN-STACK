// JS DAY 7 FUNCTIONS AND SCOPES
// Intro to Functions.....
// Functions are reusable blocks of code that perform a specific tasks.

//1. Fn Defination and Calling


// Fn Definition
function sayHello (){
    console.log("Hello, world!");
}

// Fn Calling
sayHello(); // Output: Hello, world!

//E1
// Simple Greet Fn
function greet (){
    console.log("Welcome to JavaScript!");
}

greet ();

//E2
//Display a Message
function showMessage (){
    console.log('Learning functions is fun!');
}
showMessage();

//E3
// Multiple actions in one functions
function introduction (){
    console.log('My Name is Javascript');
    console.log('I was created in 1995');
    console.log('I run in browser');
}

introduction();


// 2.Fn with Arguments

//syntax
// function functionName (){
//     // code
// }

/// E1 Personalized greeting

function greetuser(name){
    console.log(`Hello ${name}!`);
}

greetuser('Abdul Bari');
greetuser('Taha');
greetuser('Aijaz');

//E2 Calculate sum of 2 nums
function addNumbers (a,b){
    let sum = a + b;
    console.log(`Sum is:  ${sum}`);
}
addNumbers(2,3);

// E3 Calculate Average

function calcAverage (a,b,c){
    let avg = (a+b+c)/ 3;
    console.log(avg);
}
calcAverage(2,2,2);

//E4 Create personalized messages
function createMessage (name,age){
    console.log(`${name} is ${age} years old`);
}

createMessage('Abdul Bari',21);

//E5 Calculate rectangle area

function areaRectangle (length,width){
let area = length*width;
console.log('Area of Rectangle is:',area);
}

areaRectangle(5,10);
areaRectangle(6,18);


//  3.The Return Keyword 
// --> It sends a value back from the function to where it was called.
// --> Code after return never executes


//E1
// Return sum of two numbers 

function sum (a,b){
    return a + b;
}

let result = sum (5,3);
console.log('The sum is:',result);


// E2 Multiply

function Mul (x,y){
    return x*y;
}
let answer = Mul(6,2);
console.log('The answer is:',answer); // 12

// E3
function test(){
    return 10;
    console.log("This will never print");
    return 20;
}

let value = test();
console.log(value);

/// E4
function getPrice(){
    return 50;
}
let price = getPrice();
let tax = price*0.1; // 5
let total = price + tax;
console.log(total); //55

// E5
// return string

function getGreet (name){
    return'Hello ,' +name;
}
let message = getGreet('Alice');
console.log(message);

// 4. Understanding Scope
// scope determines where variables can be accessed in your Code.

// 1.Global scope: everyone can see
// 2. Function Scope: Only people inside can see them.
//3. Block Scope: Only accesible from inside.

//E1
// Basic function scope
function showScope (){
    let score = 100;
    console.log(score); // works
}
showScope(); // O/p 100 Works

// console.log(score); // error: not defined


//E2
function fun1(){
    let x = 10;
    console.log(x);
}
function fun2 (){
    let x = 20;
    console.log(x);
}

fun1(); //10
fun2();// 20

// Block Scope
// Variables declared with 'let' or 'const' inside curly braces {} cannot be accessed outside.
//E3 block scope with if statement
if (true){
    let temp = 42;
    console.log(temp); // 42 Works
}

// console.log(temp); // Error: temp is not define

//E4 with loops

for (let i = 0; i<3; i++){
    console.log(i);
}
// console.log(i);  // Error :"i" is not defined!!!!


// E5 Block Scope with Curly Braces

{
    let secret = 'Hidden';
    console.log(secret);
}

// console.log(secret); // Error : secret not defined.



// 5. Lexical Scope
// in nested functions , Inner Functions can access variables from Outer functions, and not vice versa.
// One WaY GLass

//E1
function Outer (){
    let x = 10;
    function Inner(){
        x = x + 10; // Inner can see x
        // let y = 20; // y cannot be seen by Outer 
        console.log(x);
    }
    Inner();
}

Outer();


//E2 
function l1(){
    let a = 10;

    function l2(){
        let b =  a + 20;

        function l3(){
            let c = a + b;
            console.log(a); // Can see "a"
            console.log(b); // Can see "b"
            console.log(c);
        }

        l3();
    }
    l2();
}
l1();

// E3
function outer (){
    function inner(){
        let secret = 'Hidden';
        // console.log(secret);
    }
    inner();
    // console.log(secret); // Error: secret is not defined
}
outer ();

//E4

function greet(name){
    function createMessage(){
        return "Hello," + name;
    }
    console.log(createMessage());
}
greet ("BOB");


//6. Function Expressions
// Functions can be defined as expressions and assigned to variables.

// Function Expression
const muliply = function (a,b){
    return a * b;

};
console.log(muliply(4,5));
console.log(muliply(5,7));

//E2
const sayHi = function (name){
    console.log("Hi "+name +'!');
};

sayHi ("Tom");
sayHi ('Sarah');

// E3 Arrow function 
const square = (num ) =>{
    return num * num;
};
console.log(square(5));
console.log(square(10));



// E4 storing diffreent functions in variablesconst 
const add = function ( a, b){
    return a + b;
};

const sub = function ( a,b){
    return a - b;
};

console.log(add(2,3));
console.log(sub (9,8));


// Higher order functions
// function repeatTask(func , n){
//     for (let i =0;i<n;i++){
//         func();
//     }
// }

// const alertuser = () =>{
//     alert("Alert");
// }


// repeatTask (alertuser,3); // Alerts 3 times


// E2
// apply discount to price
function applyDiscount (price, discountFunc){
    return discountFunc(price);
}
const tenPercent = (price) => price * 0.9;
const twentyPercent = (price) => price * 0.8;


let result1 = applyDiscount(100,tenPercent);
console.log(result1);


// E3 Process numbers in array
function ProcessArray ( arr, processor){
    for (let i = 0;i<arr.length;i++){
        processor(arr[i]);
    }
}
const printDouble = (num) => { console.log(num * 2);

};

ProcessArray([1,2,3], printDouble);


// Methods


// E1 Bank Account Object
const account = {
    balance: 1000,
    deposit (amount){
        this.balance = this.balance + amount;
        console.log("New Balance", this.balance);
    },
    withdraw(amount){
        this.balance = this.balance -amount;
        console.log("New Balance", this.balance);
    },
    balanceCheck (){
        console.log('The available balance is:',this.balance);
    }
   
};
account.deposit(500);
account.withdraw(600);
account.balanceCheck();

// E2 
const  counter = {
    count :0,
    increment (){
        this.count++;
        console.log(("count " + this.count));
    },
    reset (){
    this.count =0;
    console.log("Counter reset");
}
};
counter.increment();
counter.increment();
counter.reset();
counter.increment();
console.log(counter);