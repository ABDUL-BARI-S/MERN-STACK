// if-else statements

//Problem 1

let num = -5;
if (num>0){
    console.log("Number is positive:",num)
}else{
    console.log("The Number is Negative:",num)
}
// Problem 2
let age = 17;
if (age >= 18){
console.log("Eligible-->",age);
}
else {
    console.log("Not Eligible-->",age);
}
// Problem 3
//Grade Calculator
let marks = 85;
    if (marks>=90)
{
    console.log("Grade-A");
}
    else if(marks>=80){
    console.log("Grade-B")
}
    else if(marks>=70){
    console.log("Grade-C")
}
    else if(marks>=60){
    console.log("Grade-D")
}
    else {
    console.log("Grade-F")
}
//Problem 4
//Login System
let username = 'admin';
let password = "12345";
if (username =='admin' && password == '12345')
{
    console.log('Login Successfull');
}
else {
    console.log('Login Failed!');
}
// Problem 5
//Weekend Check
let day = "Monday";
if (day =="Saturday" || day =="Sunday")
{
    console.log ('Weekend');
}
else {
    console.log("Weekday")
}
// Problem 6
//Ticket Pricing
let age1 = 60;
if(age1<12){
    console.log("$5");
}
if (age1 >=12 && age1 < 60)
{
    console.log("$8");
}
if(age1 >= 60) {
    console.log("$6");
}
// Problem 7
//Free shipping
let orderTotal = '$40';
let isPremium = true;
if (orderTotal >= '$50' || isPremium == true )
{
    console.log("Free Shipping");
}
else {
    console.log("Shipping Applied");
}
// Problem 8
//Nested Conditionals
let marks1 = 75;
if (marks1 >= 33){
    if(marks1>=80)
    {
        console.log("Pass with distinction");
        
    }
    else {
        console.log("Pass");        
    }
}
if (marks1 < 33)
{
    console.log("Fail");    
}
//Problem 9
//Temperature and Rain
let Temperature =25;
let isRaining = false;
if (Temperature > 30)
{
    console.log("Hot day");
}
if (Temperature > 20 && Temperature <=30)
{
    if(isRaining)
    {
        console.log("Pleasant but rainy");
    }
    else{
        console.log("Perfect Weather");
    }
}
if (Temperature < 20){
    console.log("Cold Day");    
}
// Problem 10
//Switch statement // Day of Week
let dayNum = 3;
switch(dayNum)
{
    case 1: console.log("Monday");
    break
    case 2:console.log("Tuesday");
    break
    case 3:console.log("Wednesday");
    break
    case 4:console.log("Thursday");
    break
    case 5:console.log("Friday");
    break
    case 6:console.log("Saturday");
    break
    case 7:console.log("Sunday");
    break

    default:console.log("Invalid Day");
}
// Problem 11
//Traffic Light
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
// Problem 12
//Month to Season
let month =7;
switch(month)
{
    case 12:
    case 1:
    case 2:
        console.log("WINTER");
        break
    case 3:
    case 4:
    case 5:
        console.log("SPRING");
        break
    case 6:
    case 7:
    case 8:
        console.log("SUMMER");
        break
    case 9:
    case 10:
    case 11:
        console.log("FALL");
        break
    default: if (month >12 );
    {
        console.log("Only 12 moths are there");
    }     
}
// Problem 13
//Truthy and Falsy
let userName = "";
if (userName){
    console.log(`Welcome ${userName}`);
} else {
    console.log("Please enter a username");
    
}
// Problem 14
let score = 0;
if (score)
{
    console.log(score);
} else {
    console.log("No score yet!");    
}
// Part F 
// Problem 15 Voting Eligibility
let Age = 20;
let isCitizen = true;
let hasVoted = false;
if (Age >=18 && isCitizen && !hasVoted)
    {
        console.log("You can vote");        
    } else {
        console.log("Not Eligible");        
    }
    // Problem 16
    // Discount Calculator
    let total = 100;
    let isPremiummem = false;
    if (isPremiummem){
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

    // Problem 17
    // Number Checker
    // let Dnum = 19;
    // if (Dnum % 3 ==0 && Dnum % 5 ==0)
    // {
    //     console.log("FizzBuzz");
    // }
    // else if (Dnum % 3 == 0)
    // {
    //     console.log("Fizz");
    // }
    // else if (Dnum % 5 == 0)
    // {
    //     console.log("Buzz"); 
    // } else {
    //     console.log(Dnum);
        
    // }
    // //User  Interaction
    // // Problem 18
    // AGE = prompt("Enter your age:")
    // if (AGE >= 18)
    // {
    //     alert("You are an Adult,you can vote")
        
    // }
    // // Problem 19
    // // Simple Calculator
    // let num1 = Number(prompt("Enter first operand:"));
    // let num2 = Number(prompt("Enter second operand:"));
    // let operator =prompt("Select the operator from the following(+,-,*,/)");
    // if (operator == '+')
    // {
    //     alert(num1 + num2);
    // }
    // else if(operator == '-')
    // {
    //     alert(num1-num2);
    // }
    // else if (operator == '*')
    // {
    //     alert(num1*num2)
    // }
    // else if (operator == '/')
    // {
    //     alert(num1/num2);
    // }
    // else {
    //     alert("Invalid operator!")
    // }
    // Problem 20
    // Number Guessing
    // let secretNumber = 7;
    // let guessNumber = Number(prompt("Enter the number between 1 to 50:"));
    // if (guessNumber == secretNumber){
    //     alert("Congratulations")
    //     console.log("Congratulations! you got it right");
    // } else if (guessNumber > secretNumber)
    // { alert("Too High!")
    //     console.log("Too High!");    
    // } else if (guessNumber < secretNumber)
    // { alert("Too Low!")
    //     console.log("Too Low!");
    // }
    // Problem 21
    //Golden String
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
    // Problem 22
    // Largest of Three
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
    // Problem 23
    // Quartely Months
    let quarter = 2;
    switch(quarter){
        case 1:
            console.log("January,February,March");
            break
        case 2:
            console.log("April,May,June");
            break
        case 3:
            console.log("July,August,September");
            break
        case 4:
            console.log("October, November,December");
            break
        default : console.log("Invaild quarter");      
    }
// Problem 24
// Divisibility by 10
// let numberD = Number(prompt("Enter A number:"));
// if (numberD % 10 == 0){
//     console.log("Good");
// } else {
//     console.log("Bad");
// }
// Problem 25
// Multiple of 7
let numD = 14;
if (numD % 7 == 0 && numD % 2 == 0){
    console.log("Special number");
    
} else if (numD % 7 == 0 && numD % 2 != 0){
    console.log("Lucky number");
} else if(numD % 7 != 0){
    console.log("Regular number");  
}