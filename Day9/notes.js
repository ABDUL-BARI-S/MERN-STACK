// Js Day 9 notes
// Modern Array Methods

// 1. forEach
// {
// // forEach executes a provided function once for each element in an array. It's a cleaner replacement for
// // traditional for loops
// // syntax : Array,forEach ((element,index,array => {

// // });
// }


// {
// // let fruits = ['Apple','Banana','Mango','Orange'];
// // fruits.forEach((fruit) => {
// // console.log(fruit);
// // });
// }


// {
// //E2
// // let colors = ['Red','Green','Orange','Blue','Pink'];
// // colors.forEach((color,index) => {
// //     console.log(`${[index]}: ${color}`);
// // });
// }


{
//E3

let numbers = [10,20,30,40,50];
let sum = 0;
numbers.forEach((number,index) =>{
    sum += number;

});
console.log(`Total: ${sum} `);
}


// {
// //E4

// let prices = [99, 149, 299, 499];
// prices.forEach ((price) => {
//     console.log(`₹${price}.00`);
// });
// }


// {
// //E5

// let names = ["alice", "bob", "charlie"];
// let upperName = new Array();
// names.forEach((name) =>{
//     upperName.push(name.toUpperCase());
// });
// console.log(upperName);
// }


// {
// //E6 
// let numbers = [1,2,3,4,5];
// numbers.forEach((num) => {
//     console.log(`5 X ${num} = ${5*num}`);
// });


// }

// {
//     //Rahul is 20 years old
//     // E7
//     let students = [
//         {name:'Rahul',age:20}, 
//         {name:"Yelina",age:22},
//         {name:'Hamza',age:30}
//     ];
//     students.forEach((student) => {
//         console.log(`${student.name} is ${student.age} years Old.`);
//     });
// }

{
    // E8   Checking conditions
    let scores = [85, 92, 78, 45, 90];
    scores.forEach((score) => {
        if (score > 80){
            console.log(`${score} --> Excellent!`);
        } else {
            console.log(`${score} Keep Trying one day you will suceed~~~`);
        }
    });
}

{
    //The map Method
    // map creates a new array populated with the results of calling a provided function on every element in the calling array.
    // syntax : Array.map((element,index,array) => {
    // });

    //E1
    let numbers = [1, 2, 3, 4, 5];
    let doubled = numbers.map((number) => {
        return number * 2;
    });
    console.log(numbers,doubled);

}

{
    //E2
    let names = ['Alice','Bob','Charlie'];
    let upperName = names.map((name) => name.toUpperCase());
    console.log(names);
    console.log(upperName);
}

{
    let numbers = [1,2,3,4,5];
    let squared = numbers.map ((num) => num ** 2);
    console.log(numbers);
    console.log(squared); 
}

// E4
{
    let students = [
        {name:'John',marks:85},
        {name:'Sarah',marks:92},
        {name:'Mike',marks:72},
    ];
let names = students.map((student) => student.name);
console.log(names);
}

//E5
{
    let prices = [100,200,150,300];
    let pricesWithGST = prices.map((price) => price*1.18);
    console.log(pricesWithGST);
}

//E6
{
    let firstNames = ['Raj','Priya','Amit'];
    let lastNames = ['Sharma','Patel','Kumar'];
    let fullNames = lastNames.map((lastName,index) => {
        return `${firstNames[index]} ${lastName}`
    });
    console.log(fullNames);
}

//E7
{
    let amounts = [100,250,500,1000];
    let formatted = amounts.map((amount) => {
        return `₹${amount}.00`;
    });
    console.log(formatted);
}

//E8
{
    let items = ["Home","About",'Services','Contact'];
    let menuItems = items.map((item) => `<li>${item}</li>`);
    console.log(menuItems);
}

//E9
{
    let fruits = ["Apple", "Banana", "Mango"];
    let numbredList = fruits.map((fruit,i) => `${i + 1}. ${fruit}`);
    console.log(numbredList);
}

//The Filter Method
{
    // filter creates a new array with all elements that pass the test implemented by the provided function.
    // syntax : Array.filter((element,index,array) => {
    // });
    
    //E1

let numbers = [1,2,3,4,5,6,7,8,9,10];
let evens = numbers.filter((number) => number % 2 === 0);
console.log(numbers);
console.log(evens);

let odd = numbers.filter((number) => number % 2 != 0);
console.log(odd);

}   

{
    //E3
    let grades = [78,45,34,92,56,67];
    let passing = grades.filter((grade) => grade > 50);
    console.log(passing);
}

{
    //E4
    let words = ["hi", "hello", "bye", "goodbye", "hey"];
    let longWords = words.filter((word) => word.length > 3);
    console.log(longWords);
}

{
    let people = [
 { name: "John", age: 17 },
 { name: "Sarah", age: 22 },
 { name: "Mike", age: 15 },
 { name: "Emma", age: 25 },
 { name: "Tom", age: 16 }
];
let adults = people.filter ((person) => person.age > 18);

console.log(adults);
}


{
let names = ["alice", "Bob", "Andrew", "Charlie", "Amanda"];
let aNames = names.filter((name) => name[0] === ('A' || 'a' )|| name[0] === 'a');
console.log(aNames);

}


{
    let products = [
 { name: "Laptop", price: 50000 },
 { name: "Mouse", price: 500 },
 { name: "Keyboard", price: 1500 },
 { name: "Monitor", price: 15000 }
];
let affordable = products.filter ((product) => product.price<=2000);
console.log(affordable);
}

{
    let cart = ["apple", "banana", "apple", "mango", "apple", "orange"];

    let withoutApples = cart.filter((item) => item !== 'apple');
    console.log(withoutApples);
}

{
    //E9
    let numbers = [5,6,7,-5,-8,7,-2,4];
    let positives = numbers.filter((num) => num > 0);
    console.log(positives);
}

{
    let tasks = [
 { task: "Buy milk", done: true },
 { task: "Clean room", done: false },
 { task: "Study", done: true },
 { task: "Exercise", done: false }
];

let completedTask = tasks.filter ((task) => task.done === true);
console.log(completedTask);
}

//Some and Every Methods
{
    // some method checks if at least one element in the array passes the test implemented by the provided function.
    // syntax : Array.some((element,index,array) => {
    // });     
    //every method checks if all elements in the array pass the test implemented by the provided function.
    // syntax : Array.every((element,index,array) => {
    // });
    
//E1

let ages = [20, 25, 18, 30, 22];
let allAdults = ages.every((age) => age >=18);
console.log(allAdults);


}

{

    let ages = [20, 25, 17, 30, 22];
    let allAdults = ages.every((age) => age>= 18);
    console.log(allAdults);
}

{
    let products = [
 { name: "Laptop", inStock: true },
 { name: "Mouse", inStock: true },
 { name: "Keyboard", inStock: false }
];
let allAvailable = products.every((product) => product.inStock === true);
console.log(allAvailable);
}
//The Some Methods
{
    let ages = [20,25,17,30,22];
    let hasTeenager = ages.some((age) => age < 18);
    console.log(hasTeenager);
}

{
    let numbers = [5,6,7,-5,4];
    let positives = numbers.some((num) => num > 0);
    console.log(positives);
}
{
    let prices = [1500, 2000, 450, 3000];
    let cheapProduct = prices.some((price) => price < 500);
    console.log(cheapProduct);
}

//Comapring some and every
{
let ages = [20, 25, 18, 30, 22];

let allAdults = ages.every((age) => age >= 18);
console.log(allAdults);

// some
let someAdults = ages.some((age) => age >= 18 );
console.log(someAdults);
}

{
    let ages = [20, 25, 15, 30, 22];
    let allAdults = ages.every((age) => age >= 18);
    console.log(`Is everyone above 18 : `,allAdults); // false

    let someAdults = ages.some((age) => age >= 18);
    console.log(`Atleast one person is above 18 :`,someAdults);

}

//Practise Problem
{
    let cities = ['Hyderabad','Delhi','Bengaluru','Mumbai','Chennai'];
    cities.forEach((city) => {
        console.log(`I want to visit ${city} `);
    });
}
{
    //P2
    let numbers = [1,2,3,4,5];
    let newNumbers = numbers.map ((num) => num + 100 );
    console.log(newNumbers);
}
{
    //p3 
    let numbers = [1,2,3,4,5,6,7,8,9,20,12,13,14,15,16,17,18,19,20];
    let divisibleByThree = numbers.filter((nums) => nums % 3 === 0);
    console.log(divisibleByThree);
}
{
    //P4
    let students = [
        {name:'Khaja',age:21,marks:90},
        {name:'Abbas',age:22,marks:88},
        {name:'Taha',age:31,marks:77},
        {name:'Abdul',age:21,marks:52},
        {name:'aijaz',age:22,marks:44},

    ];
    let grades = students.map((student) => {
        if(student.marks >=90){
            student.Grade = 'A';
        } else if(student.marks >=75){
            student.Grade = 'B';
        } else if (student.marks >=50){
            student.Grade = 'C';
        } else {
            student.Grade = 'F';
        }
    });
    console.log(grades);
}