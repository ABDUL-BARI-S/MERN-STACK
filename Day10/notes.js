// console.log(document);
// console.dir(document);


// // 1.SELECTING ELEMENTS BY ID

// // Select the Main Image
// let mainImage = document.getElementById('mainImg');
// console.log(mainImage);

// // Select the Heading
// let heading = document.getElementById('heading1');
// console.log(heading);

// // Checking if Element Exists

// // let element = document.getElementById("nonexistent");
// // console.log(element);

// // 2.SELECTING ELEMENTS BY CLASS NAME

// // let oldImages = document.getElementsByClassName('oldImg');
// // console.log(oldImages); 

// // Access Individual Elements
// // let oldImages = document.getElementsByClassName('oldImg');
// // console.log(oldImages[0]);
// // console.log(oldImages[1]);
// // console.log(oldImages[2]);

// // Loop through Collection

// let oldImages = document.getElementsByClassName('oldImg');
// for(let i =0;i<oldImages.length;i++){
// console.log(oldImages[i]);
// }

// // Select Box Links

// let boxLinks = document.getElementsByClassName('boxLink');
// console.log(boxLinks);

// // SELECTING ELEMENTS BY TAG NAME

// let paragraphs = document.getElementsByTagName('p');
// console.log(paragraphs);

// // Count Elements
// // let paragraphs = document.getElementsByTagName('p');
// console.log(`The number of paras are: ${paragraphs.length}`);

// // Selcting all Images
// let AllImages = document.getElementsByTagName('img');
// console.log(AllImages);
// console.log(AllImages.length);

// // QUERY SELECTOR


// // querySelector is the most flexible and modern way to select elements. It uses CSS selector syntax, which you
// // might already know from styling!

// // Two Methods:
// // querySelector() - Returns the first matching element
// // querySelectorAll() - Returns all matching elements (NodeList)


// // Syntax Rules:
// // use "#" for IDs #mainImg
// // use "." for Classes .oldImag
// // use tag name directly

// // Example 1

// // Select by ID

// let headings = document.querySelector('#heading1');
// console.log(heading);

// // E2  Select by class

// let firstOldImage = document.querySelector('.oldImg');
// console.log(firstOldImage);

// // Select All Elements with querySelectorAll
// let allOldImages = document.querySelectorAll('.oldImg');
// console.log(allOldImages);

// // Slect by tag
// let firstParagraph = document.querySelector('p');
// console.log(firstParagraph);

// // Complex Selector 
// {
// let boxLinks = document.querySelectorAll('.box a');
// console.log(boxLinks);
// }


// // innerText

// // innerText shows only the text that is visible to the user. It respects CSS properties like display: none .

// let para = document.querySelector('#description');
// console.log(para.innerText);

// // E2
// {
//     let heading = document.querySelector('#heading1');
//     heading.innerText = 'Our Amazing Solar System';

// }

// // E3
// {
//     let firstPara = document.querySelector('p');
//     console.log(firstPara);
// }

// // textContent

// //textContent shows all text inside an element, including hidden content and extra whitespace, exactly as written in the HTML source.
// //E1
// {
//     let para = document.querySelector('#description');
//     console.log(para.textContent);
// }


// // Change text Content
// {
//     let heading = document.querySelector('h1');
//     heading.textContent = 'Welcome to Space!';
// }

// // Example 3: Compare with innerText
// {
//     let element = document.querySelector("#description");
//     console.log(element.innerText); 
//     console.log(element.textContent);
// }

// // innerHTML

// // E1
// {
//     let para = document.querySelector('p');
// console.log(para.innerHTML);
// }

// //e2 
// {
//     let heading = document.querySelector('#heading1');
//     heading.innerHTML = '<u> The Solar System</u>';

// }

// //e3
// {
//     let heading = document.querySelector("h1");
//      heading.innerHTML = "The <span style='color: gold;'>Solar</span> System";
// }

// // E4
// {
//     let para = document.querySelector("p");
//     console.log(para.innerHTML);
// }

// Practise Questions

// e1 & e2
let heading = document.getElementById('heading1');
heading.textContent = 'Exploring Our Solar System';

let firstPara = document.querySelector('p');
console.log(firstPara.innerHTML);

let heading2 = document.querySelector('h2');
heading2.textContent = "⭐ Overview";

//e3

let allImages = document.getElementsByClassName('oldImg');
console.log(allImages.length);

heading.innerHTML = '<strong id="heading1">The Solar System</strong>';

let allLinks = document.querySelectorAll('.box a');
console.log(allLinks.length);