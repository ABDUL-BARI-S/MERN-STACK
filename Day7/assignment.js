// Day 7 Assignment


//Section 1 Intro to Functions

//Q1

function printPattern (n){
    for (i = 1;i<=n;i++){
        let stars = "";
        for ( j =1;j<=i;j++){
            stars += '* ';
        }
        console.log(stars);
    }
}

printPattern(10);

//Q2
function studentInfo (){
    let student = {
        name:'John Doe',
        Age:20,
        Course:'JavaScript',
    };
    console.log('Name :',student.name,'\n','Age:',student.Age,'\n',"Course:",student.Course,'\n');
}
studentInfo();


//S2 Functions with Arguments
//Q1
function multiplyThree (a,b,c){
    let mul = a*b*c;
    console.log(mul);
}

multiplyThree(2,3,4);
multiplyThree(5,5,2);

//Q2
function isEligibleToVote (name,age){
    if (age >=18 ){
        console.log(name, 'is eligible to Vote');
    } else {
        console.log(name, ' is not eligible to  Vote');
    }
}

isEligibleToVote('Bari',21);


//S3 The return Keyword
//Q1
function findLargest (n1,n2){
    if (n1 > n2){
        return n1;
    } else {
        return n2;
    }

}

let result = findLargest(23,43);
console.log('the largest number is:',result);


//Q2
function calculateDiscount (originalPrice, discountPercentage){
    return (originalPrice/100)*discountPercentage;

}

let answer = calculateDiscount(90,15);
console.log(answer);

//S4 Understanding Scope
//Q1
let x = 10;

function test (){
    let x = 20;
    console.log(x);
}
test ();
console.log(x);

//Q2


// Error in the original code:
function calculate (){
    let result = 100;
}
console.log(result);
calculate ();

// corrected code: 
function calculate (){
    let result = 100;
    console.log(result);
}
calculate ();   

//S5 Lexical Scope
// Q1
function outer (){
    let message = 'Hello';
    function inner (){
        console.log(message);
    }
    inner();
}

outer ();



//Q2
function parent(){
    let a = 10;

    function child (){
let  b = 20;
console.log(a + b);
    }
    child(); // 30
    // console.log(b);  // Error b is not defined as the parent cannot access childrens scope vars.

}
parent (); //  output ---> 30

//S6 Function Expression
//Q1
{
const divide = function (a,b){
    return a/b;
}
let result = divide(15,3);
console.log('This is the result after division',result);

}


//Q2
{
    let celsiusToFahrenheit = function (celsius){
        let formula = (celsius * 9/5) + 32;
        return formula;
    }

    let result = celsiusToFahrenheit(25);
    console.log('The convertion from celsius to fahreinheit is :',result);
}

//S7 Higher - Order - Functions

//Q1
{
let add = (a,b) =>  a + b;;
const sub = (a,b) => a-b;
const mul = (a,b) =>  a * b;

let executeOperation = function (a,b,operation){

   return  operation (a,b);
}
let result = executeOperation(2,3,mul);
console.log(`The result  is :`, result);
}

// Q2
const sayHello = () => console.log('Hello');

let repeat = function (func, n){
    for (let i =0;i<n;i++){
        func();
    }

}
repeat (sayHello,4);

//S8 Methods
//Q1
let student = {
    name:'bari',
    marks:[18,17,20,20],
   getAvg (){
    let avg = (this.marks[0] + this.marks[1]+ this.marks[2] + this.marks[3]) / 4;
    console.log(`${this.name} got avg marks = ${avg}`);
   }
   
};
student.getAvg();

// Q2
let rectangle = {
    length:10,
    width:5,
    getArea(){
        return (rectangle.length * this.width);
    },
    getPerimeter (){
        return 2 * (this.length + this.width);
    },
};

console.log('Area of rectangle:',rectangle.getArea());
console.log('Perimeter of a rectangle:',rectangle.getPerimeter());

