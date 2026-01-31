// /*1. Introduction to DOM Events
// Events are signals that the browser sends to notify your code that something has happened. Think of them like
// notifications on your phone - you don't constantly check your phone, you wait for the notification sound, then
// you react.
// Events can be triggered by:
// User actions: clicking, typing, scrolling, hovering
// Browser actions: page loaded, image finished loading*/


// // 2. Event Listeners with  addEventListener

// // syn: element.addEventListener(eventType,callbackFunction);

// // e1

// // {
// //     let btn = document.querySelector('button');

// // btn.addEventListener('click',function(){
// //     btn.style.backgroundColor = 'pink';
// //     // alert('You Clicked Me!');
// // })
// // }
// // let button = document.querySelector('#myBtn');

// // button.addEventListener('click',() => {
// //     console.log('first action');
// // });

// // button.addEventListener('click', () => {
// //     console.log('Second action');
// // });

// // e3
// {
//     let para = document.querySelector('p');
//     let count = 0;

//     para.addEventListener("click",function (){
//         count = count  + 1;
//         para.innerText = (`You clicked me ${count} times`);
//     });
// }

// // Mouse & Pointer Events

// /* Mouse events track cursor movements and clicks. They're essential for creating interactive hover effects, drag
// and-drop, and clickable interfaces.
// Common Mouse Events
// click - Single left click
// dblclick - Double click
// mouseenter - Mouse enters element area (hover starts)
// mouseleave - Mouse exits element area (hover ends)*/

// // E1
// let box = document.querySelector('.box');

// box.addEventListener('mouseenter',function (){
//     box.style.backgroundColor = 'yellow';
//     console.log('Mouse Entered!');
// });

// box.addEventListener('mouseleave', function (){
//     box.style.backgroundColor = 'white';
//     console.log('mouse left!');
// });


// // e2

// let hideBtn = document.querySelector('#hideBtn');
// let content = document.querySelector('#content');

// hideBtn.addEventListener('click', function (){
//     if (content.style.display === 'none'){
//         content.style.display = 'block';
//         hideBtn.innerText = 'Hide';
//     } else {
//         content.style.display = 'none';
//         hideBtn.innerText = 'Show';
//     }
// });

// // e3

// let card = document.querySelector(".card");
// card.addEventListener("mouseenter", function() {
//  card.style.transform = "scale(1.1)";
//  card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
// });
// card.addEventListener("mouseleave", function() {
//  card.style.transform = "scale(1)";
//  card.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
// });


// this keyword in Event Listeners

// When you use a regular function (not an arrow function) inside an event listener, the keyword (this)
// refers to the element that triggered the event. This is incredibly powerful for writing reusable code.


// let h1  = document.querySelector('h1');
// let h2 = document.querySelector('h2');
// let button  = document.querySelector('button');


// function changeColor() {
//     this.style.backgroundColor = 'lightblue';
//     console.log((this.innerText + ' was clicked'));
// }

// h1.addEventListener('click', changeColor);
// h2.addEventListener('click',changeColor);
// button.addEventListener('dblclick',changeColor);

// e2
//  let boxes = document.querySelector('.box');
//  function toggleActive () {
//     this.classList.toggle('active');
//  }
//  for (let box of boxes){
//     box.addEventListener('click',toggleActive);
//  }



 // Keyboard Events

//  let input = document.querySelector('input');

//  input.addEventListener('keydown',function(eve){

//     console.log("Key:",eve.key);
//     console.log('Code:',eve.code);
//  });

 // E2

// let player = document.querySelector("#player");

// document.addEventListener("keydown", function (event) {
//   let style = getComputedStyle(player);

//   let top = parseInt(style.top);
//   let left = parseInt(style.left);

//   if (event.code === "ArrowUp") {
//     player.style.top = (top - 10) + "px";
//   } 
//   else if (event.code === "ArrowDown") {
//     player.style.top = (top + 10) + "px";
//   } 
//   else if (event.code === "ArrowLeft") {
//     player.style.left = (left - 10) + "px";
//   } 
//   else if (event.code === "ArrowRight") {
//     player.style.left = (left + 10) + "px";
//   }
// });

let form = document.querySelector('form');
form.addEventListener('submit',function(event){
    event.preventDefault();
    console.log('Form Submitted!');
});

