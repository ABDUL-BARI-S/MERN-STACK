// Problem 1 & 2
const first_name = "Abdul";
let age = 21;
let student = true;
const favourite_color = "Blue"
let No_of_Siblings = 3
console.log(typeof first_name,typeof age,typeof student,typeof favourite_color,typeof No_of_Siblings)
// Problem 3
let score;
typeof score
console.log(score)
let winner = null;
typeof winner;
console.log(winner)
//undefined is the one to which we not assign any value just create it and leave while null is the one where some value is there but but of no use.
// Problem 4
let firstName = 'Abdul';
let lastName = 'Bari';
let fullName = firstName + lastName;
console.log(fullName)
// Problem 5
let a = '5';
let b = 3;
let result = a + b;
console.log(result);
console.log(typeof result)
typeof a
typeof b
// 
// Part B :-Problem 6
let num1 = 45;
let num2 = 12;
let sum = num1 + num2;
let diffrence = num1 + num2;
let Product = num1*num2;
let Quotient =  num1/num2;
let Remainder = num1%num2;
console.log()

// Problem 7
let celsius = 25;
const fahrenheit = (celsius*9/5) + 32;
console.log(fahrenheit)
// Problem 8
const pi = 3.14;
let r = 7;
let circumference = 2*pi*r;
let area = pi*(r*r);
console.log(circumference.toFixed(2),area.toFixed(2))
// Problem 9
let notebook_total = 215;
pens_total = 30;
backpack = 850;

subTotal  = notebook_total + pens_total + backpack;
discount_amount = subTotal /10;
final_total  = subTotal - discount_amount;
// Problem 10
let number = 17;
if (number % 2 == 0)
{
    console.log("Even")

}
else{
    console.log("Odd")
}
// Problem 12
let result12 = (10+20)*5/3;
console.log(result12);
// Problem 13
let finalResult = (15+5)*3-10/4;
console.log(finalResult)

// Problem 14
let bankAccount = 5000;
bankAccount+=15000;
bankAccount-=8000;
bankAccount+=5000;
bankAccount-=3000;
console.log(bankAccount)
// Problem 16
let x= 10;
let y = x++;
console.log("x:",x,"y:",y);

let ab = 10;
let ba = ++a;
console.log("a:",a,"b:",b)

// Problem 17
let countdown = 10;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
countdown--;
console.log(countdown)
console.log("!!!!!!Happy Birthday!!!!!!")

// Problem 18
let Num  = 5;
let newNum = Num++;
newNum = ++Num; //What will be gthe value of Num and newNum? 
// After the above line of code execution both will become "7".
console.log(Num,newNum)
if (Num === newNum )
    console.log("Equal")
else{
    console.log("Not Equal")
}
// Problem 19
let result_u = 0/0;
//Undefined
let result_s = "hello"*5;
//hello
//hello
// hello
// hello
// hello

// Problem 20
let value = 100;
let value2 = "test" / 2;
let value3 = 0/0;
let value4 =  '123';
console.log(typeof value2)

// Problem 21
let math = 85;
let science = 92;
let English = 78;
let History = 88;
let Computer = 95;
let average = (math+science+English+History+Computer)/5;
console.log("Your average grade is:",average);
// Problem 22
let currentYear = 2025;
let birthYear = 2004;
let myAge = currentYear - birthYear;
console.log(`In ${currentYear}, you are ${myAge} years old`);

// Problem 23
let n1 =10;
let n2 = 20;
console.log("After Swapping the variables:")
n2 = n2-10;
n1 = n2 + n1; 
console.log('n1:',n1,'n2:',n2)
// Problem 24
let num = 456;
let first = Math.floor(num/100);
let remaining = num % 100;
let second = Math.floor(remaining/10);
let third = remaining %10;
let sumOf = first +second +third;
console.log("Sum of digits:",sumOf);

//End of Assignment:1 of Js

