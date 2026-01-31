// Variables  in Js
let age = 23;
let name = 'tony starck';
let isStudent = true;
// score = 95;
// console.log(score)

//Data types
let age1 = 23; //Integer
let price = 99.99; //Decimal(floating-point)
let temperature = -15; //Negative number
let distance = 1.5e6; //Scientific notation(1,500,000)

//Strings
let name_Actor = "Tony Stark";
let greeting = "Hello World";
let message = `Welcome,${name_Actor}`;

//Boolean
let isLoggedIn = false;
let hasPermission = true;
if (isLoggedIn){
    console.log("student discount applied!");
} 

// Undefined
let score;
console.log(score)
console.log(typeof score)

//Null
let data = null;
let user = null;
user  = {name:"alice",id:101};

//Symbol
let id1 = Symbol('id');
let id2 = Symbol('id');
console.log(id1===id2);

//Checking Data type
console.log(typeof 25);
console.log(typeof 'Hello');
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 123n);


//Arithematic Operators
//Addition
let sum = 5+3;
let resultSum = 10+20+5;
console.log(sum,resultSum);

//Subtraction
let sum_2= 5-3;
let resultSum_2 = 10-5;
console.log(sum_2,resultSum_2);

//Multiplication
let sum_3= 5*3;
let resultSum_3= 10*5;
console.log(sum_3,resultSum_3);

//Modulo %
let sum_4 = 5%3;
let resultSum_4= 10+20+5;
console.log(sum_4,resultSum_4);

//Exponentiation **
let square_1 = 5**2;
console.log(square_1);

// String Indexing in JS

let name_ = `AbdulBari`
console.log(name_[0]);
console.log(name_.length);
console.log(name_[length]);

//BigInt
let bigNumber = 900124563584n;
console.log(bigNumber)

//Exponentation
let square = 5**2;
console.log(square)

// Template Literals in JS
price = 20
item = "Apples"
console.log(`The Price of ${item} is ${price}`)

let productName = "Wireless Mouse"
let productPrice = 29.99;
let inStock = true;

let description = `"Product:${productName} | Price:$${productPrice} | In Stock:${inStock}"`

console.log(description)

// Comparison Operators

console.log(5>6)
console.log(10<=6)

//Compound assignment Operators
let num1 = 20;
num1+=5;
console.log(num1)
num1-=5;
console.log(num1)
num1*=5;
console.log(num1)
num1/=5;
console.log(num1)
num1%=10;
console.log(num1)

// Pre and post increment and decrement(Unary Operators)
let count = 5;
let result = count++;
console.log('count:',count,'result:',result)
//Here firstly value is assigned to result then increment is done as a result the value of count is increaesed by 1 and result is not incremented.
let count1 = 5;
let result1 = ++count1;
console.log('count:',count1,'result:',result1)
//In here first value is incremented and then stored and updated.
let count2 = 6;
let result2 = count2--;
console.log('count:',count2,'result:',result2)

//Loop counter use  cases of Incremet and decrement
let i = 0;
while (i<5) {
    console.log(i);
    i++;
}
let countdown = 10;
while (countdown>0){
    console.log(countdown);
    countdown--;
}
console.log("Blast Off!");

//standalone 
let cnt = 10;
cnt++;
console.log(cnt);

//Avoid this if necessary
let result_1 = cnt++  + ++cnt;
console.log(result_1);
console.log(cnt);

//Clear use this 
let x_ = 5;
x_++;
x_++;
let y_ = x_+x_;
console.log(y_);



//  ARITHMETIC OPERATIONS

let sum = 5 + 3;              // 8 (Addition) 
let product = 4 * 5;          // 20 (Multiplication)
let quotient = 20 / 4;        // 5 (Division) 
let remainder = 12 % 5;       // 2 (Modulo) 
let squared = 5 ** 2;         // 25 (Exponentiation) 

// String Concatenation 
let fullName = "Tony" + " " + "Stark"; // "Tony Stark" 

//  NaN (NOT-A-NUMBER)
let invalid1 = 0 / 0;         
let invalid2 = Number("abc"); 
// NaN is not equal to itself 
console.log(NaN == NaN);      // false 
// Recommended check for NaN 
console.log(Number.isNaN(invalid1)); // true 


//  OPERATOR PRECEDENCE
// let result1 = 5 + 3 * 2;      // 11 (Multiplication first)
// let result2 = (5 + 3) * 2;    // 16 (Parentheses first) 

//  ASSIGNMENT OPERATORS (SHORTHAND)
let total = 100;
total += 50;  // total = total + 50 (150) 
total -= 20;  // total = total - 20 (130) 
total *= 2;   // total = total * 2 (260) 
total /= 4;   // total = total / 4 (65) 


//  UNARY OPERATORS
// let count = 5;
// Post-increment: Use old value, then increment 
let post = count++;           // post = 5, count = 6 

// Pre-increment: Increment first, then use new value 
let pre = ++count;            // pre = 7, count = 7 

// Decrement (--) works the same way 
count--; //post Increment first assign value and then Increment.
--count; // pre Increment and then assigns value.                   // count = 6 
