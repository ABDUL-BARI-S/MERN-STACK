// S1  Basic Object Literals
//Q1

let car = {
    brand:"Tesla",
    model:"Model 3",
    year:2024,
    color:'white'
};
console.log(car);

//Q2
let movie = {
    title:"Inception",
    director:'Christopher Nolan',
    year:2010,
    rating:8.8
};

console.log(movie.rating);
console.log(movie["director"]);

//S2
//Q1
let student = {
    name:"john",
    age:20,
    grade:"B"
};

student.grade = "A";
student.city = 'Mumbai';
delete student.age;



console.log(student);

//Q2

let product = {
    name:'Laptop',
    price:'50000'
};

product.price = 45000;
product['brand'] = 'Dell';
product.inStock = true;

console.log(product);


//S3
// Nested Objects
//Q1
let classroom  = {
    teacher:{name:'Ms. Smith', subject:'Math'},
    student1:{name:'Alice',grade:'A'},
    student2:{name:'Bob',grade:'B+'}
};

console.log(classroom.teacher.name,' here she is');
console.log(classroom.student1.grade);
console.log(classroom.student2.name);

//Q2
let company = {
    engineering:{employees:40,manager:'John'},
    sales:{employees:25,manager:'Sarah'}
};

console.log('No of Employees in engineering are:',company.engineering.employees);
console.log(company.sales.manager);

company.engineering.employees = 45;

console.log(company);
console.log('No of Employees in engineering are:',company.engineering.employees);


//S4 Array of Objects
//Q1
let students = [
    {student:1,name:'Emma',age:20,grade:'A'},
    {student:2,name:'Liam',age:21,grade:'B'},
    {student:3,name:'Olivia',age:19,grade:'A+'}
];

console.log(students[0].name);
console.log(students[2].grade);
console.log('NO OF STUDENTS ARE:',students.length);

//Q2
let products = [
    {id:101,name:'Phone',price:30000},
    {id:102,name:'Laptop',price:55000},
    {id:103,name:'Tablet',price:20000},
];

console.log(products[1].name);
console.log(products[0].price);
products.push({id:'104',name:'Smartwatch',price:15000});
console.log(products.length);
console.log(products);


//S5 Complex Array of Objects
let post = [
    {username:'tech_guru',content:'Learning Javascript!',likes:150},
    {username:'code_ninja',content:'Arrays are Awesome',likes:200}
];

console.log(post[0].content);
console.log(post[1].likes);
post[0].likes = 175;

console.log(post[0].likes);

//Q2

let courses = [
    {name:'JavaScript',duration:40,instructor:'John'},
    {name:'Python',duration:35,instructor:'Sarah'},
    {name:'React',duration:30,instructor:'Mike'}
];

console.log(courses[1].instructor);
console.log(courses[0].duration);
courses[2].duration = 32;
console.log(courses[0].name);
console.log(courses[1].name);
console.log(courses[2].name);

//S6 Math Object Basics
//Q1
console.log(Math.PI);
let expo = Math.pow(2,5);
console.log(expo);
console.log(Math.abs(-25));

//Q2
console.log(Math.floor(7.8));
console.log(Math.ceil(7.2));
console.log(Math.pow(3,4));
console.log(Math.abs(-100));



//S7
//Q1
let randomDecimalNo = Math.floor(Math.random() * 10);
console.log(randomDecimalNo);

let DecimalNo = Math.floor(Math.random() * 100);
console.log(DecimalNo);
//Q2
let  randomDecimal = Math.random();
console.log(randomDecimal);
randomDecimal *= 5;
console.log(randomDecimal);
randomDecimal*= 20;
console.log(randomDecimal);

//S8 (1 - 10)
//Q1
let step1 = Math.random();
console.log(step1);
let step2 = step1 *10;
console.log(step2);
let step3 = Math.floor(step2);
console.log(step3);
let step4 = 1 + step3;
console.log(step4);

//Q2
let randonInt = Math.ceil((Math.random()*10));
console.log(randonInt);
let anotherInt = Math.floor((Math.random() * 10)+1);
console.log(anotherInt);

// Using string Methods
let str = String(Math.random()*10);
let result = str.slice(0,2).replace('.','');
console.log(result);

//S9
//Q1
let dice = Math.ceil(Math.random()*6);
console.log(dice);

let rating = Math.floor(Math.random() * 5 +1);
console.log(rating);
//Q2
let day = Math.ceil(Math.random() * 7);
console.log('Today is',day,' day of the week!');

let age = Math.floor((Math.random() *(25-18+1) + 18));
console.log(age);

//S10
//Q1
// Math.floor(Math.random() * (max - min +1)) + min;

let RN = Math.floor(Math.random() * (10-5+1) + 5);
console.log(RN);
let Five_Hundread = Math.floor(Math.random()*(100-50+1) + 50);
console.log(Five_Hundread); 

//Q2
let examScore = Math.floor(Math.random() * (100-0+1) + 0);
console.log(examScore);


//S11

//Q1
colors = ["red", "green", "blue", "yellow", "purple"];
let randomIndex = Math.floor(Math.random() * colors.length);
console.log(randomIndex,colors[randomIndex]);


//Q2
foods = ["Pizza", "Burger", "Pasta", "Sushi"];
let Rindex = Math.floor(Math.random()* foods.length);
console.log(Rindex,foods[Rindex]);
let favoriteFoods = ['Biryani','Shawarma','Mandi','Chicken 65', 'Butter chicken','Kheer'];
let favtIndex = Math.floor(Math.random()*favoriteFoods.length);
console.log(favtIndex,'My food is',favoriteFoods[favtIndex]);

//S12
//Q1
let players = [
    {name:'Alice',score:0},
    {name:'Bob',score:0},
    {name:'Charlie',score:0}
];

players[0].score  = Math.floor(Math.random() * 6);
players[1].score = Math.floor(Math.random()*6);
players[2].score = Math.floor(Math.random()*6);

console.log(players);


// S13 Nested Objects with Random Values
//Q1
let game = {
    player1:{name:'Alice',health:100,damage:0},
    player2:{name:'Bob',health:100,damage:0}
};

game.player1.damage = Math.floor(Math.random() * (30-10+1) +10);
console.log(game.player1);
game['player2']['damage'] = Math.floor(Math.random() * (30-10+1) + 10);
console.log(game['player2']);
console.log(game.player1.damage,game.player2.damage);

//Q2
let weather = {
    monday:{temp:0,humidity:0},
    tuesday:{temp:0,humidity:0}
};

weather.monday.temp = Math.floor(Math.random() * (35-20+1) + 20);
weather.monday.humidity = Math.floor(Math.random() * (80-40 + 1) + 40);
weather.tuesday.temp = Math.floor(Math.random() * (35-20+1) + 20);
weather.tuesday.humidity = Math.floor(Math.random() * (80-40+1) + 40);

console.log(weather);


//S14

let studentsM = [
    {name:'Emma',math:0,science:0},
    {name:"Liam",math:0,science:0},
    {name:'Olivia',math:0,science:0}
];
//Assigning Maths Marks
studentsM[0].math = Math.floor(Math.random()* 41 + 60);
studentsM[1].math = Math.floor(Math.random()* 41 + 60);
studentsM[2].math = Math.floor(Math.random()* 41 + 60);

//Assigining science marks
studentsM[0].science = Math.floor(Math.random()* 41 + 60);
studentsM[1].science = Math.floor(Math.random()* 41 + 60);
studentsM[2].science = Math.floor(Math.random()* 41 + 60);

// Printing UPdated Values
console.log(studentsM);

// Q2
let tickets = [];

for (i=1;i<=5;i++){
let ticketNumbers = Math.floor(Math.random()*(100-30+1) +30 );
tickets.push(ticketNumbers);
}
console.log(tickets);

if (tickets[i] == 41){
    console.log('Congratulations you won!');
}else  {
    console.log('Better luck next time!');
}