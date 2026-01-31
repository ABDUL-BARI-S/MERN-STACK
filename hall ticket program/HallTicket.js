let userInput = prompt("Enter your roll no:");
let collegeCode = userInput.slice(0,4);
let batch = userInput.slice(4,6);
let department = userInput.slice(6,9);
let rollno = userInput.slice(9,12);

// console.log('College Code:',collegeCode);
// console.log('Batch:',batch);
// console.log('Department:',department);
// console.log('Roll Number:',rollno);

switch (collegeCode) {
            case "1605":
                console.log(`College ISLEC(${collegeCode})`);
                break
            case '1604':
                console.log(`You are from DCET`);
                break

             default:
                console.log(`enter valid code:`);
        }

switch(batch){
    case '21':
        console.log(`Batch: 20${batch}`);
        break;
    case '22':
        console.log(`Batch: 20${batch}`);
        break;
    default:
        console.log('Invalid batch');
}

switch(department){
    case '733':
        console.log("Department: CSE");
        break;
    case '734':
        console.log("Department: ECE");
        break;
    default:
        console.log("Invalid Department");
}
switch(rollno){
    case '147':
        console.log(`Your rollno: ${rollno}`);
        break;
    case '150':
         console.log(`Your Roll no:${rollno}`);
         break;
    default:
        console.log('Invalid Roll no');
}
    