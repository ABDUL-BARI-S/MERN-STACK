// The if statement
let age = 18;

if (age >= 18) {
  console.log("Eligible to vote");
}
//Temertaure Check
let temperature = 35;
if (temperature>30)
{
    console.log("It's hot outside!");
    
}
//  Password Validation---
let password = "secure123";
if (password.length > 8){
    console.log("Strong Password");
}

//  else if  statement
let marks = 75;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else if (marks >= 60) {
  console.log("Grade C");
} else if (marks < 50){
  console.log("Fail");
}
// Traffic speed Check
let speed = 85;
if (speed > 100){
    console.log(`Severe speeding - Heavy fine`);
}
else if (speed > 80){
    console.log(`Speeding - Warning`);
}
else if (speed > 60){
    console.log(`Normal speed`);
}
//  Age Category
let ageS= 35;
if (ageS >= 60){
    console.log(`Senior citizen`)
}
else if (ageS>= 18){
    console.log(`Adult`)
}
else if (ageS >= 13){
    console.log(`Teenager`)
}
// The else Statement
let number = 5;

if (number % 2 === 0) {
  console.log("Even number");
} else {
  console.log("Odd number");
}
//Voting Eligibility
let age11 = 16;
if (age11 >= 18){
    console.log(`You can Vote`);
}
else{
    console.log(`You cannot Vote yet`);
}
// Login System
let userName = "admin";
let password1 = "1234";
if (userName === "admin" && password1 === "1234"){
    console.log(`Login Successful!`);
}
else{
    console.log(`Invalid credentials`);
}

//Nested conditionals
let marksG = 65;

if (marksG >= 35) {          // Outer condition
  if (marksG >= 75) {        // Inner condition
    console.log("Distinction");
  } else {
    console.log("Pass");
  }
} else {
  console.log("Fail");
}
//Logical Operators
// AND &&
let age1 = 20;
let hasLiscense = true;

if (age1 >= 18 && hasLiscense) {
  console.log("Allowed entry");
}
//OR ||
let isAdmin = false;
let isUser = true;

if (isAdmin || isUser) {
  console.log("Access granted");
}
// NOT !
let isLoggedIn = false;

if (!isLoggedIn) {
  console.log("Please login");
}

// Combining Logical Operators
let Age = 25;
let isCitizen = true;
let hasVoted = false;
if (Age >= 18 && isCitizen && !hasVoted){
    console.log("Eligible to vote");  
}
// Truthy and Falsy Values
// Falsy Values are "false,0,-0,"",null,undefined,NaN, 0n."
// Truthy Values are "true,1,-1,"Hello",[],{},"false","0"."
let username = "";
if (username){
    console.log("welcome," + username);
    
}else {
    console.log("Please enter a username");
    
}
//Switch Statement
let signal = "yellow";
switch(signal)
{
    case 'red':
        console.log("Stop");
        break  
    case 'yellow' :
        console.log('Slow Down');
        break
    case 'green':
        console.log('Go');
        break


    default:console.log("Invalid Signal");    
}
// User interaction
// alert() 
let name1 = prompt("Enter your name");
alert("Welcome " + name1);
// Template Literals
let score = 97;
alert(`Your score is ${score}`);

// prompt()
let numberD = Number(prompt("Enter A number:"));
if (numberD % 10 == 0){
    console.log("Good");
} else {
    console.log("Bad");
}
//Pratice Program
// Positive and Negative
let num = Number(prompt("Enter Number:"));

if (num > 0) {
  console.log("Positive number");
} else if (num < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}
// Golden string
let str = "Amazing";
    if (str[0] == 'a' || str[0] == 'A')
    {
        if (str.length > 5)
        {
            console.log("Golden String!");
            
        }
        else {
        console.log("Not a Golden String!"); 
    }
    }
    //Largest of three
    let num1 = 45;
    let num2 = 53;
    let num3 = 52;
    if (num1 > num2 && num1 > num3){
        console.log("Largest",num1);
        
    } else if (num2 > num1 && num2 > num3){
        console.log("Largest", num2);
        
    } else if (num3 > num1 && num3 > num2){
        console.log("Largest", num3);
        
    }
    //Shopping discount
    let total = Number(prompt("Enter cart Total"));
     if (total > 150){
          discount = total*0.20;
          FinalAmount = total - discount;
        console.log(`Final amount:${FinalAmount}`);
    } else if (total > 100){
        discount = total*0.15;
        FinalAmount = total - discount;
        console.log(`Final amount:${FinalAmount}`);
    } else if (total >50)
    { discount = total*0.10;
        FinalAmount = total - discount;
        console.log(`Final amount:${FinalAmount}`);
    } else {
        console.log("NO discount");
    }
// Leap Year Checker
let year = Number(prompt("Enter a year:"));

if((year%4 === 0 && year % 100 !== 0) || (year % 400 === 0))
  alert(`${year}is a leap year`)
} else {
  alert(`${year} is not a leap year`)
}