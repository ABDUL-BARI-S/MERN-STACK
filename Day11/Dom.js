// // JS Day 11
// // Document Object Model (DOM) Manipulation


// // 1.Manipulating Attributes
// // Attributes are extra information inside HTML tags like id , src , class , href , etc. JavaScript lets us read and
// // change these values

// // Methods:
// // getAttribute(attr) - Read the current value
// // setAttribute(attr, value) - Change the value

// //E1

// let solarImg = document.querySelector('img');
// let idName = solarImg.getAttribute('id');
// console.log(idName);

// // E2

// solarImg.setAttribute('id','earthImg');

// // E3

// // solarImg.setAttribute('src', 'asse');

// //E4
// let link = document.querySelector('a');
// console.log(link.getAttribute('href'));
// link.setAttribute('href', 'https://nasa.gov');

// // E5
// let heading = document.querySelector('h1');
// let headId = heading.getAttribute('id');
// console.log(headId);

// let header1111 = heading.getAttribute('class');
// console.log(header1111);

// 2. Manipulating Styles
// We can change the style of HTML elements using JavaScript by accessing the style property of an element.
// We can set any CSS property using camelCase notation.


//E1
// let heading  = document.querySelector('h1');
// heading.style.color = 'orange';

//E2 change backgroundColor (camelCase)

// heading.style.backgroundColor = 'black';

//E3
// let para = document.querySelector('p');
// para.style.color = 'white';
// para.style.fontSize = '20px';
// para.style.padding = '15px';

// // e4

let img = document.querySelector('img');
img.style.width = '500px';
img.style.borderRadius = '10px';

// //E5
// let box = document.querySelector('.box');
// box.style.display = 'none';

// The claasslist Property

// The preferred way to style elements! Instead of writing inline styles, we add or remove CSS classes that are
// already defined in our CSS file.

// Methods:
// classList.add(className) - Add a class
// classList.remove(className) - Remove a class
// classList.contains(className) - Check if class exists (returns true/false)
// classList.toggle(className) - Add if missing, remove if present


//E1 Add a Class


    let para = document.querySelector('p');
    para.classList.add('green');
    console.log(para);



//E2 Remove a Class


para.classList.remove('green');
console.log(para);

//E3 Check If a class exists
console.log(para.classList.contains('green'));

//E4 Toggle a Class

para.classList.toggle('green');
console.log(para.classList.contains('green'));

// E5 Toggle Class on Button Click

let box = document.querySelector('.box');
let btn = document.querySelector('button');

btn.addEventListener('click', function (){
    box.classList.toggle('highlight');
});




// Navigation the DOM Tree 

// Once you select an element, you can find its "family members" - parents, children, and siblings

// Methods:
// parentElement - Get the parent
// children - Get all child elements (returns a collection)
// nextElementSibling - Get the next sibling
// previousElementSibling - Get the previous sibling

// E1
{
    let box = document.querySelector('.box');
    let boxChildren = box.children;
    console.log(boxChildren);
}

//E2
{
    let list = document.querySelector('ul');
    console.log(list.parentElement);
}

// e3
{
    let list = document.querySelector('ul');
    let firstItem = list.children[1];
    let secondItem = firstItem.nextElementSibling;
    console.log(secondItem.innerText);
}


// e4
{
    let box = document.querySelector('.box');
    console.log(box.children[0]);
    console.log(box.children[box.children.length - 1]);
}

 // e5
{
    let head1 = document.querySelector('#heading1');
    let nextEl = heading1.nextElementSibling;
    let afterThat = nextEl.nextElementSibling;
    let para = afterThat.nextElementSibling;
    console.log(afterThat.innerText, para);

}


// 5.Adding ELements to the Page

// To add new content dynamically:
// 1. 
// CREATE the element in memory
// 2. 
// ADD it to the DOM
// Step 1: Create
// document.createElement('tagName') - Creates a new element (not visible yet


// Step 2: Add (Choose one method)
// appendChild(element) - Add to the END of parent
// append(element) - Modern version, add to END
// prepend(element) - Add to the START of parent
// insertAdjacentElement(position, element) - Precise placement

// E1
{
    //S1:
    let btn = document.createElement('button');
    btn.innerText = 'Explore Universe!';
    btn.style.margin = '10px';
    btn.style.color = 'yellow';
    btn.style.backgroundColor = 'black';
    // btn.style.fontSize = '0.5em';
    // btn.style.textAlign = 'middle';
    // btn.style.borderRadius = '50px';

    //S2:
    let box = document.querySelector('.box');
    box.appendChild(btn);
     
}
// E2

{
    let heading = document.createElement('h3');
    heading.innerText = 'Welcome to Space!';

    let body = document.querySelector('body');
    body.prepend(heading);
}

//E3
{
    let newPara = document.createElement('p');
    newPara.innerText = 'The Universe is vast and mysterious.' ;
    newPara.style.color = 'cyan';
    newPara.style.fontSize = '18px';

    let box = document.querySelector('.box');
    box.appendChild(newPara);
}


// E4
{
    let badge = document.createElement('span');
    badge.innerText = "� New!";

    let heading = document.querySelector('h1');
    heading.insertAdjacentElement('beforeend', badge);
}

// E5

{
    let list = document.querySelector('ul');

    let item1 = document.createElement('li');
    item1.innerText = 'Neptune: Ice Giant';
    list.style.color = 'cyan';

    let item2 = document.createElement('li');
    item2.innerText = 'Uranus: Ice Giant';

    list.appendChild(item1);
    list.appendChild(item2);
}

// insertAdjacentElement Positions

let warning = document.createElement('p');
warning.innerText =" ⚠  Content may change";

let desc = document.querySelector('#description');
desc.insertAdjacentElement("beforebegin",warning);

// E2

let icon = document.createElement('span');
icon.innerText =  "🌍 ";

let heading = document.querySelector('h1');
heading.insertAdjacentElement('afterbegin',icon);


// Removing Elements from the Page


// Methods:
// element.remove() - Removes the element itself (Modern way)
// parent.removeChild(child) - Removes a specific child (Old way)

// E1
// let oldImg = document.querySelector('.oldImg');
// oldImg.remove();

// e2

{
    let oldImg = document.querySelectorAll('.oldImg');
    for (let img of oldImg){
        img.remove();
    }
}

// e3
{
    let btn = document.querySelector('button');
    let box = document.querySelector('.box');

    btn.addEventListener('dbClick', function(){
        box.remove();
    });
}








// let para = document.querySelector('p');
// {
//     let solarImg = document.querySelector('img');
//     let idName = solarImg.getAttribute('id');
//     console.log(idName);

//     //e2
//     solarImg.setAttribute('id', 'galaxyImg');

//     //e3
//     solarImg.setAttribute('src', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800');

//     //e4
//     let link = document.querySelector('a');
//     console.log(link.getAttribute('href')); 
//     link.setAttribute('href', 'https://www.nasa.gov/');

//     //e5
//     let heading = document.getElementById('h1');
//     // let headId = heading.getAttribute('id');
//     // console.log(headId);


// }

// {
//     let heading = document.querySelector('h1');
//     heading.style.color = 'orange';

//     //e2
//     heading.style.backgroundColor = 'black';

//     //e3
//     let para = document.querySelector('p');
//     para.style.color ='white';
//     para.style.fontSize = '20px';
//     para.style.padding = '15px';

//     //e4
//     let img = document.querySelector('img');
//     img.style.width = '400px';
//     img.style.borderRadius = '10px';

//     //e5
//     let box = document.querySelector('.box');
//     // box.style.display = 'none';


// }
// {
//     para.classList.add('green');
//     console.log(para);    

//     //e2
//     para.classList.remove('green');

//     //e3
//     console.log(para.classList.contains('green'));

//     //e4
//     para.classList.toggle('green');
//     para.classList.toggle('green');

//     //e5
//     let box = document.querySelector('.box');
//     let btn = document.querySelector('button');

//     btn.addEventListener('click', function(){
//         box.classList.toggle('highlight');
//     })

// }

// {
//     let box = document.querySelector('.box');
//     let boxChildren = box.children;
//     console.log(boxChildren);

//     //e2
//     let list = document.querySelector('ul');
//     console.log(list.parentElement);

//     //e3
//     let firstItem = list.children[0];
//     let secondItem = firstItem.nextElementSibling;
//     console.log(secondItem.innerText);

//     //e4
//     console.log(box.children[0]);
//     console.log(box.children[box.children.length - 1]);

//     //e5
//     let heading1 = document.querySelector('#heading1');
//     let nextEln = heading1.nextElementSibling;
//     let afterThat = nextEln.nextElementSibling;
//     console.log(afterThat.innerText);
// }
// {
//     let newBtn = document.createElement('button');
//     newBtn.innerText = 'Explore Universe!';

//     let box = document.querySelector('.box');
//     box.appendChild(newBtn);

//     //e2
//     let heading = document.createElement('h3');
//     heading.innerText = "Welcome to Space!";
//     let body = document.querySelector('body');
//     body.prepend(heading);

//     //e3
//     let newPara = document.createElement('p');
//     newPara.innerText = "The universe is vast and mysterious.";
//     newPara.style.color = 'cyan';
//     newPara.style.fontSize = '18px';

//     box.appendChild(newPara);

//     //e4
//     let badge = document.createElement('span');
//     badge.innerText = " 🌟 New!";
//     let heading3 = document.querySelector('h1');
//     heading3.insertAdjacentElement('beforeend', badge);

//     //e5
//     let list = document.querySelector('ul');
//     let item1 = document.createElement('li');
//     item1.innerText = "Neptune: Ice Giant";
//     let item2 = document.createElement('li');
//     item2.innerText = "Uranus: Ice Giant";
//     list.appendChild(item1);
//     list.appendChild(item2);


// }

// {
//     let warning = document.createElement('p');
//     warning.innerText = "⚠️ Content may change";
//     let desc = document.querySelector('#description');
//     desc.insertAdjacentElement('beforebegin', warning);

//     //e2
//     let icon = document.createElement('span');
//     icon.innerText = "🌍 ";
//     let heading = document.querySelector('h1');
//     heading.insertAdjacentElement('afterbegin', icon);

//     //e3
//     let arrow = document.createElement('span');
//     arrow.innerText = " →";
//     let heading2 = document.querySelector('h2');
//     heading2.insertAdjacentElement('beforeend', arrow);


// }

// {
//     let oldImg = document.querySelector('.oldImg');
//     oldImg.remove();

//     //e2
//     let imageContainer = document.querySelector('.images');
//     imageContainer.removeChild(oldImg);

//     //e3
//     let oldImages = document.querySelectorAll('.oldImg');
//     for (let img of oldImages) {
//     img.remove();
//     }

//     //e4
//     let btn = document.querySelector('button');
//     let box = document.querySelector('.box');
//     btn.addEventListener('click', function() {
//     box.remove(); // Box disappears when button is clicked
//     });

//     //e5
//     let list = document.querySelector('ul');
//     let firstItem = list.children[0];
//     firstItem.remove();
// }