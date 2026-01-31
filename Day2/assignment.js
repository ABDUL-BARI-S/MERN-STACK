// Problem 1
let firstName = 'Abdul';
// 2ndPlace invalid
let userEmail = "@gmail.com"
let total_price = 20;
let $amount = 20;
// my variable invalid as it contains space which is not allowed
let _privateData = 'data'
// let  invalid as it is a keyword
// Problem 2
let userName = 'Alice';
let firstPrize = 1000;
let total_cost = 250;
let userAge = 25;
// Problem 3
let emailId = 'john@gmail.com';
let isLoggedIn = true;
let finalGrade = 85;
let productPrice = 99.99;
// Problem 4
let isItRaining = false;
let isTheUserAnAdult = true;
let doesThePasswordMatch = false;
// Problem 5
let x = 10;
console.log( (typeof x))
//number
let  a = "hello";
console.log(typeof x)
//string
let x_ = true;
console.log(typeof x_)
//boolean
// Problem 6
let lang = "JavaScript";
// lang[0] = J;
//lang[4]= = S;
console.log(lang.length)
console.log(lang[lang.length-1])

// Problem 7
let message1 = "Hello Everyone";
let message2 = `It's a sunny day`;
let message3 = "He said, 'Hello'";
// Problem 8
let firstname = "John";
let lastname = "Doe";
let fullname = firstname + " " + lastname+"!";
console.log(fullname)
let greeting = "Hello," +  fullname;
let age = 25;
let info = "john is" + age + "years old";
console.log(info)


// Problem 9 and 10
let name = "Alice";
let score = 95;
let message = "Student" + name + "scored" + score + "points";
console.log(`Student ${name} scored ${score} points`)
// Problem 11
//Undefined Example
let score1;
console.log(score1)
// Null Example
let winner = null;
console.log(winner)
// Problem 12
console.log(10>5)
//true
console.log(3<2)
//false
console.log(5>=5)
//true
console.log(8<=10)
//true
console.log(7!=7)
//false
console.log(15>20)
//false
// Problem 13
let Age = 18;
console.log(Age>=18)
//true
let temperature = 30;
console.log(temperature>25)
//true
// Problem 14
console.log(5==5);
//true
console.log(5===5);
//true
console.log(5=='5');
//true
console.log(5==='5');
//false
console.log(true==1);
//true
console.log(true===1);
// false
console.log(0==false);
// true
console.log(0===false);
// false
// Problem 15
let userInput = "10";
if(userInput === 10){
    console.log("Input is 10");
}
// Problem 16
console.log('a'>'A');
// true
console.log('b'<'c');
//false
console.log('Z'<'a');
//false
console.log('10'<'2');
//it is because internally it is treated as string not as number.
//true
// Problem 17
let str1 = "Hello";
let str2 = "HELLO";
if (str1.toLowerCase ==str2.toLowerCase)
{
    console.log("True")
}
else {
    console.log("False")
}
// Problem 18
let userName1 = "Sarah";
let hour = 9;//9 AM 
console.log(`Good morning,${userName1}`)

// Problem 19
let userage = 16;
let minimumAge = 18;
let isOldEnough = minimumAge<=userage;
console.log(isOldEnough)
//false
// Problem 20
let email = "alice@gmail.com";
let firstchar = email[0]
let isValid = firstchar >= 'a' && firstchar <= 'z';
console.log(isValid)

// Problem 21
let productName = "Wireless Mouse";
let productPrice1 = 29.99;
let inStock = true;
let description = "Product:" + productName +"|"+"Price:"+ productPrice1+"|"+"In Stock:"+inStock;
console.log(description)
// Problem 22
let firstName1 = "John";
let middleName1 = "Robert0";
let lastName1 = "Smith";

let initials = (firstName1[0]+'.'+middleName1[0]+'.'+lastName1[0]);
console.log(initials);
// Problem 23
//let 1stPlace = "Gold";
// Variables doesnot start with numbers
//let user name  = "Alice";
//Variables doesnot have spaces
//let total-cost = 100; 
// Variables doesnot have heifen(-) intrepreter will consider it as minus sign.
if (age == 18){
    console.log("You can vote");
}
let message_ = `It's a beautiful day`;

// Problem 24
let user_input = 25;

if(user_input===25)
{
    console.log("Input is correct");
}
else{
    console.log("Input is incorrect")
}
// Problem 25
let password = "Pass123";
let isLongEnough = ([password.length]>=6);
let startsWithUppercase = (password[0]>='A' && password[0]<='Z');
let endsWithNumber = (password[password.length -1]>=0 && password[password.length -1]>=9)
console.log("Password is long enough:",isLongEnough);
console.log("Starts with uppercase:",startsWithUppercase);
console.log("Ends with Number:",endsWithNumber);
console.log(([password.length]>=6))


