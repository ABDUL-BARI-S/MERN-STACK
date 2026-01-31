// // Day 8 
// // this keyword 
// let car = {
//     brand:'rolls royce',
//     model: 'phantom',
//     price: "1000000",
//     displayInfo (){
//         console.log(`Brand: ${this.brand}| Model:${this.model} |Price:${this.price}:`);
//     },
//     applyDiscount(percentage){
//         let discount = (percentage/100) * this.price;
//         let newPrice = this.price - discount;
//         console.log("After applying Discount the new Price is ",newPrice);
//     }

// }
// car.displayInfo();
// car.applyDiscount(20);

// // Student Grade Calculator
// let student = {
//     name:'Abdul',
//     subjects:[
//         {name:'math',marks:85},
//         {name:'science',marks:90},
//         {name:'English',marks:88}
//     ],


//     calculateAvg (){
//        let average = (this.subjects[0].marks + this.subjects[1].marks + this.subjects[2].marks) / 3;
//        return average;
      
//     },
//     displayReport (){
//         console.log(this.name, this.calculateAvg ());
//     }
// };

// console.log(student.calculateAvg());

// // Part 2 Exception Handling 
// //Q1
// let safeDivide = function (a,b){
//     try {
//         if ( b == 0){
          
//            throw 'Cannot divide by zero';
//         }
//          return a /b;
//     } catch (error){
//         console.log('Error:', error);
//     }
//     }
// console.log(safeDivide(10,0));

// //Q2
//  let getElement = function (arr,index){
//     try{
//         if(index<0){
//             throw 'Index Cannot be Negative!';
//         }
//         else if (index>=arr.length){
//             throw 'Index out of bounds!'
//         }
//         return arr[index];
//     } catch(error){
//         console.log('Error:',error);
//     }
//  }

//  console.log(getElement([1,2,3,4],-1));



// const sum = n => n*n;
// let result = sum (5);
// console.log(result);

//Part 3 Arrow Functions
// E1
//Q1
let numbers = [12,5,8,21,16,3,18,9];
const fil = () => {
    for(let i =0;i<numbers.length;i++){
    if (numbers[i]>10){
       console.log(numbers[i]);
}
    }
}
fil();


//Part 4
// //Q1
//  let count = 10;
//  let id = setInterval(() => {
//     console.log(`Countdown is: ${count}`);
//     count--;
//     if (count == 0){
//         console.log(`Time's up!`);
//         clearInterval(id);
//     }
    
//  },1000);

 //Q2
 
//  let animateText = function (str){
//     let char = '';
//         for (let i =0 ;i<str.length; i++){
//       setTimeout(() => {

//     char += str[i];
//     console.log(char);
// }, (i+1) * 300);

//  }
//  }

//  animateText('Hello');

 //Part 5 Arrow fns
 //Q1

 let timer = {
    seconds:0,
    intervalId : null,

     start : function () {
      this.intervalId = setInterval(() => {
      this.seconds++;
      console.log(this.seconds);
    },1000)

    },

    stop : function ()  {
clearInterval(this.intervalId); 
},

    reset : function ()  {
        this.seconds = 0;
        console.log(`Timer reset`);
    }

};
// timer.start();
// timer.reset();
// console.log(timer.seconds);




//Q2
let person = {
    firstName: 'Abdul',
    lastName : 'Bari',
    greet : function (){
        setTimeout (() => {
            console.log(`Hello ${this.firstName} ${this.lastName}`);
        },5000)
    }
}

person.greet();