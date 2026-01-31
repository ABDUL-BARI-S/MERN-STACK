// JavaScript Day4 
// String Methods & Arrays
// Section 1 : String Methods [.trim(),case Conversion]
// Question 1

let userInput = "  HeLLo JaVaScRiPt  ";
let cleanInput = userInput.trim().toUpperCase()
  console.log(userInput);
  console.log(cleanInput);

//Question 2
let email = "  USER@EXAMPLE.COM ";
let formattedEmail = email.trim().toLowerCase();
console.log(formattedEmail);

//Section 2 indexOf() Method

// Question 1

let sentence = "JavaScript is awesome and JavaScript is fun";
console.log('It is Present at index',sentence.indexOf('awesome'));
console.log('It is Present at index',sentence.indexOf("JavaScript"));
console.log('Error Value not Found',sentence.indexOf("Python"));

// Question 2

let message = "Welcome to coding class";
let message_find = message.indexOf('coding');
console.log(message.indexOf('coding'));

if (message_find != -1)
{
    console.log("Found coding!");
    } else {
        console.log("Coding not found");
        
    }

//Section 3 Method Chaining

//Question 1

let rawData = "  MESSY iNpuT  ";
let processedData = rawData.trim().toLowerCase();
console.log(rawData);
console.log(processedData);

//Question 2 

password = " MyP@ssw0rd123 ";
securePassword = password.trim().toUpperCase().slice(8,)
console.log(securePassword);

//Section 4
//String Slicing
//Question 1

let fullName = "Alexander Hamilton";
let firstName = fullName.slice(0,9);
let lastName = fullName.slice(10,);
console.log(firstName);
console.log(lastName);

//Qusetion 2

let phone = "9876543210";
let areacode = phone.slice(0,3);
let lastfour = phone.slice(6,);
console.log("Area code:",areacode,"Last four:",lastfour);

//Section 5
//REPLACE METHOD
//Question 1

announcement = "The event will happen on Monday and Monday only";
updatedAnnouncement = announcement.replace("Monday","Friday");
console.log(announcement);
console.log(updatedAnnouncement);

//Question 2

let template = "Hello NAME,welcome to our website";
personalizedMessage = template.replace("NAME","Alice");
console.log(personalizedMessage);

//Section 6
//Basic arrays
//Question 1

let colors = ["red","green","blue","yellow"];
console.log("COLORS:",colors);
console.log(colors[0]);
console.log(colors[colors.length - 1]);
console.log("Total no of colors are:",colors.length);

//Question 2

let scores = [85,92,78,90,88];
console.log(scores[2]);
scores[0] = 95;
console.log(scores);
console.log('Sum is Equal to:',scores[0]+ scores[1]+ scores[2]+scores[3]+scores[4]);

//Section 7
// Question 1

let playlist = [];
playlist.push("Song1");
playlist.push("Song2");
console.log(playlist);
playlist.pop(playlist);
console.log(playlist);
playlist.unshift("Song 0");
console.log(playlist);

//Question 2

let queue = ["First","Second","Third"];
let served =[queue.shift(),queue.shift()];
queue.push("Fourth");              // DOubt
console.log(queue);
console.log(served);

// Section 8
// Search Methods

let fruits = ["apple","banana","mango","orange","banana"];
console.log('Mango index:',fruits.indexOf("mango"));
console.log('banana index:',fruits.indexOf("banana"));
console.log(fruits.indexOf("grape"));

//Question 2

let inventory = ["laptop","mouse","keyboard","monitor"];
console.log('Mouse is Available:',inventory.includes("mouse"));
console.log('Printer is Unavailable',inventory.includes("printer"));

//S9 Concat and Reverse
//Q1

let morningClasses = ["Math","English","Science"];
let afternoonClasses = ["History","Art","PE"];
let fullSchedule = morningClasses.concat(afternoonClasses);
console.log(fullSchedule);
console.log('Total no of Classes are -->',fullSchedule.length);

//Q2

let numbers = [1,2,3,4,5];
numbers.reverse();
console.log(numbers); // Original is modified

// S10 Splice ()
//Q1

let months =  ["Jan", "Feb", "Mar", "May", "Jun"];
months.splice(3,0,"Apr");
console.log(months);
//Q2
let students = ['Alice','Bob','Charlie','David','Eve'];
students.splice(2,1,"Frank","Grace");
console.log(students);

//S11 Array References
//Q1

let Original = [1,2,3];
let Reference = Original;
Reference[0] = 99;
console.log(Original);
console.log(Reference);
if([99,2,3] == [99,2,3]){
  console.log('hi');
} else {
  console.log('hello');
}

// Array does not directly stores values they store address of a local where data is stored so, when we try to assign original to reference the reference of the location is pass not the actual data so changing one array will display for both.


//Q2

let arr1 = [1,2,3];
let arr2 = [1,2,3];
console.log([1,2,3] == [1,2,3]);
console.log(arr1 == arr2);
console.log(arr1 === arr2); // both false 
// because the address of both arrays created is not same they compare address not the data passed in array that's why they are not same.

//S12 Nested Arrays
//Q1 

let board = [
  ["X","O","X"],
  ["O","X","O"],
  ["X","O","X"]
];
console.log(board[0][1]);
console.log(board[2][2]);
board[1][1] = "O";
// console.log(board);
console.log(board); 

// Q2
let scoresStudents = [
  ["Alice",85,90,92],
  ["Bob",78,85,95],
  ["Charlie",92,88,95]
];
console.log(scoresStudents[0][2]);
console.log(scoresStudents[2][0]);
Bobs_Average = (scoresStudents[1][1]+scoresStudents[1][2]+scoresStudents[1][3]) / 3;
console.log('Bobs average score is:',Bobs_Average);
scoresStudents[1][1] = 82;
console.log(scoresStudents);












 


  
  