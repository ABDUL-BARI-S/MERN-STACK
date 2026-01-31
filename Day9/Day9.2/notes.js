// Js Day 9.2 notes
// The reduce Method

// reduce executes a reducer function on each element of the array, resulting in a single output value. It "reduces"
// an array of values into one value
// let result = Array.reduce((accumulator, currentElement) =>{
//     return Updated accumulator
// } );
//E1
{
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((total,num) =>{ // total = 0 , num = 1 --> return 0 + 1;
    return total + num;
},0);
console.log('Sum is: ',sum);

}

{
    let numbers = [2,3,4,5];
    let product = numbers.reduce((result,num) => (result ) * num,1);
    console.log(product);
    }
    


{
    let cart = [
 { item: "Shirt", price: 500 },
 { item: "Shoes", price: 1200 },
 { item: "Hat", price: 300 }
];
let total = cart.reduce((sum,product) => sum + product.price,0);
console.log(total);
}

{
    let fruits = ["apple", "banana", "apple", "mango", "apple", "banana"];
    let count = fruits.reduce((counter,fruit) => {
        counter[fruit] = (counter[fruit] || 0) + 1;
        return counter;
    },{});
    console.log(count);
}

// {
//     let nested = [[1,2],[3,4],[5,6]];
//     let flat = nested.reduce((acc,arr) => acc.concat(arr),[]);
//     console.log(flat);
// }


{
let words = ['hi','hello','hey','goodbye'];
let longest = words.reduce((longest,word) => {
    return word.length > longest.length ? word: longest;
},'');
console.log(longest);
}

{
    let age = 20;
    let result = (age >=18) ? 'Adult' : 'Minor';
console.log(result);
}


{
    let scores = [85,90,78,92,88];
    let sum = scores.reduce((total,score) => total + score,0);
    let avg = sum / scores.length;
    console.log(avg);
}
// Finding Max in array

{let numbers =  [45, 78, 23, 89, 34, 12];
let max = numbers.reduce((max,num) => {
    return num > max ? num : max;

});
console.log(max);}


{let nums = [45, 78, 23, 89, 34, 12];
let min = nums.reduce((min,num) =>{
    return num < min ? num : min;
});
console.log(min);}

{
    let products = [
 { name: "Laptop", price: 50000 },
 { name: "Mouse", price: 500 },
 { name: "Monitor", price: 15000 }
];

let maxPrice = products.reduce((max,product) => {
    return product.price > max ? product.price : max;
});
console.log(maxPrice);
}
{
    let students = [
 { name: "Rahul", marks: 85 },
 { name: "Priya", marks: 92 },
 { name: "Arjun", marks: 78 }
];
let highestMarks = students.reduce((maxMarks,student) => {
    return student.marks > maxMarks.marks ? student : maxMarks;
});
console.log(highestMarks);
}


// Default Parameters 

// Default parameters allow you to set fallback values for function parameters. If no argument is provided (or
// undefined is passed), the default value is used.

//E1
{
    function greet (name = 'User'){
        console.log(`Hello, ${name}!`);
    }
    greet ('Saleem');
    greet();
}

// Calculate tax
{
    function calculateTotal(price ,taxRate = 180/1000){
    return price + (price * taxRate);
    }
    console.log(calculateTotal(1000));
    console.log(calculateTotal(1000,0.10));

}

// Multiple  defaults

{
    function createUser (name, age = 18, country = 'India'){
    return {name,age,country};
}
console.log(createUser('AKbar'));
console.log(createUser('Birbal',34,`India`));
console.log(createUser('nothing', 55,'india'));
}


{
    function power (base,exponent = 2) {
        return base ** exponent;
    }
    console.log(power(5));
}

{
    function getElements (arr,start = 0,end = arr.length){
        return arr.slice(start,end);
    }
    let nums = [1,2,3,4,5,6,7,8,9];
    console.log(getElements(nums));
    console.log(getElements(nums,2,6));
}


// The Spread Operator (...)


// The spread operator expands an iterable (array, string, object) into individual elements. Think of it as
// "unpacking" or "spreading out" contents

{let original = [1,2,3,4];
let copy = [...original];
console.log(copy);

copy.push(5);
console.log(original);
console.log(copy);
}

{ 
    let arr1 = [1,2,3];
    let arr2 = [4,5,6];
    let merged = [...arr1, ...arr2];
    console.log(merged); 
  
}


// Adding Elements while Copying

{
    let numbers = [2,3,4];
    let expanded = [1, ...numbers, 5,6,7];
    console.log(expanded);
}

// Spreading String into Array

{
    let word = 'HELLO';
    let letters = [...word];
    console.log(word,letters);
}

//Passing Array elements as Fns Args
{
    function sum (a,b,c){
        return a+b+c;
    }

    let numbers = [1,3,6];
    console.log(sum (...numbers));
}

// Finding Max in array
{
    let  numbers = [34,57,35,74,43,83,38,55+1,82 - -45 + 2,78,83];
    let max = Math.max(...numbers);
   console.log(max);
   console.log(numbers.indexOf(max))

} 

// Spread with Object Literals
{
    let original = {
        name:'John',
         age:21,
    };
    let copy = {...original};
    console.log(copy);
    copy.age = 30;
    console.log(original);
    console.log(copy);
}
//E2
{
    let user = {name:'ALice',
        age:22
    };
    let updatedUser = {...user,city:'Mumbai'};
      console.log(updatedUser);
}
//E3
{
    let user = {
        name:'Tony Stark',
        email:'tony@stark.com',
        age:45
    };
    console.log(user);
    let updatedUser = {
        ...user,
        email: 'ironman@stark.com',
        city: 'New York'
    };
    console.log(updatedUser);
}

//E4
{
    let personal = { name: 'Rahul', age: 25};
    let contact = { email:'rahul@email.com', phone: '9876543210'};
    let address = { city: 'Delhi', country: 'India'};

    let complete = { ...personal, ...contact, ...address};
    console.log(complete);
}

//E5
{
    let user = {
        name: 'John',
        address:{city : 'Mumbai', pin : 400001}
    };
    let updated = {...user,name: 'Johnny'};
    console.log(updated);
}

//E6
{
    let product = { name: 'Laptop', price:50000};
    let withTax = {
        ...product,
        tax:product.price*0.18,
        total:product.price*1.18
    };
    console.log(withTax);
}

// Rest Operator (...)

//E1
{
    function sum (...num){
        return num.reduce((total,num) => total + num,0);
    }
    console.log(sum(1,2,3));
    console.log(sum(5,10,15,20));
}

// E2
{
    function announce(winner,...others){
        console.log(`Winner: ${winner}`);
        console.log(`Runner-Up: ${others.join(',')}`);
    }
    announce('ALice','Bob','Charlie',"David",'Emily','Farah');

}

{
    function average (...numbers){
        let sum = numbers.reduce((total,num) => total + num);

        return `The Sum is:${sum/numbers.length}`;
    }
    console.log(average(2,4,6,8));
    console.log(average(10,20,40,50,30));
}

// E
{
    function mulAll (factor,...numbers){
        return numbers.map(num => num*factor);
    }
    console.log(mulAll(2,1,2,3,4,5,6,7,8,9,10));
}

// 9 Array Destructing

{let colors = ["Red", "Green", "Blue"];
let [first,second,third] = colors;
console.log(first, second, third);}

{
    // Skip elements
     let numbers = [10,20,30,40,50];
     let [first,,third,,fifth] = numbers;
     console.log(first, third, fifth);
}

{
    let a = 5;
    let b = 10;
    [a,b] = [b,a];
    console.log(a);
    console.log(b);
}

{
    let numbers = [1, 2, 3, 4, 5];
let [first, second, ...rest] = numbers;
console.log(first); 
console.log(second); 
console.log(rest); 
}


// Object Destructuring

{let student = {
    name: 'Rahul',
    age : 20,
    grade : 'A'
};
let {name,age,grade} = student;
console.log(name);
console.log(age);
console.log(grade);}

{
    let settings = {theme: 'dark'};
    let {theme,language = 'English',notifications = true} = settings;
    console.log(theme);
    console.log(language);
    console.log(notifications);
    console.log(settings);
}

{
    function displayUser({ name, age, city = "Unknown" }) {
 console.log(`${name} is ${age} years old and lives in ${city}`);
}
displayUser({ name: "Priya", age: 22, city: "Delhi" });
// Priya is 22 years old and lives in Delhi
displayUser({ name: "Tom", age: 25 });
// Tom is 25 years old and lives in Unknown
}


// API response destructuring

let apiResponse = {
    status : 'success',
    data : {
        user: 'john_doe',
        posts : 150,
        followers : 1200
    },
    timestamp: '2024-01-15'
};
let { status,
    data: {user, followers},
    timestamp
} = apiResponse;
console.log(status);
console.log(user);
console.log(followers);
console.log(timestamp);


// Practice Problems
//P1
{
    let nums = [1,2,3,4,5,6,7,8,9,10];
    let newSum = nums.reduce((total,num) =>{ 
        if (num % 2 == 0){
            total = total + num
    }
    return total
    },0);

    console.log(newSum);
}

{
    //P2
    let products = [
        {name: 'Laptop',price:45000},
        {name:'Buds',price:2000},
        {name:'Mobile',price:25000}
    ];
    let expensiveProduct = products.reduce((price,product) =>{
return product.price > price ? product.price : price;
    },0);
    console.log(` ${products[0].name} : ${expensiveProduct} `);
}

//P1
{
    function student({name,marks, email= 'Not Given'}){
console.log('Name:',name);
console.log("Marks:",marks);
console.log('Email:',email);
    };
    student({name:'Abdul Bari',marks:99,});
}

//Problem
let book = {
    title:'Song of Ice and Fire',
    author: 'George R.R Martin',
    year: 2012,
    pages: 10000
};
let {title,author:writtenBy} = book;
console.log(title);

console.log(writtenBy);
console.log(book);