// JavaScript  5.1 - Nested Loops with Arrays
// loop inside another loop
// {
// for (let i = 1; i<=3;i++){
//     for (let j =1; j<=3;j++){
//         console.log(`i=${i},j=${j}`);
//     }
// }
// }
//E2
// {
// for (let i = 1;i<=5;i++){
//     for (let  j = 1; j<=5;j++){
//         console.log(`${i} x ${j} = ${i*j}`);
//     }
// }
// }

// E3
for (let i =1; i<=5;i++){
    let star = '';
    for (let j =1;j<=i;j++){
        star +='* ';
    }
    console.log(star);
}