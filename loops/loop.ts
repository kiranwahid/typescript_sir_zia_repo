// ========================== Topic : loops ========================

// for loop
// for of loop
// for in loop
// while loop
// do while loop

// ================ for loop =========================
// for (let count = 1; count <= 100; count++) {
//     console.log(count);
    
// }





// ======================= for of loop ========================

// let myArray : string[] = ['apple','banana','water melon','orange','mango']

// for (const fruit of myArray) {
// console.log(` my favourit fruit is ${fruit}`);
    
// }


// ========================== for in loop ===================
// let myArray : string[] = ['apple','banana','water melon','orange','mango']

// for (const fruit in myArray) {
// console.log(` my favourit fruit is ${myArray[fruit]}`);
    
// }


// ======================= while loop =======================

// let myFamily : string[] = ['wahid hussain','nasreen','raheel','mehak','kanwal','kiran','muskan']

// let family  = 0

// while (family <myFamily.length){
//     console.log(`They are my family : ${myFamily[family]}`);
//     family++
// }



// ======================= do while loop =======================

// let counter = 0;
// let steps = 1

// //  do{
// // //     console.log('Hello world');
    
// // }


// do {
//     steps++;
//     counter = steps
// console.log(counter);

// } 
// while (counter < 100);

let mylesson : any[] = [];

for (let num = 0; num <= 10; num++) {
    
    
    let lesson = {
        name : num,
        status : num % 2 === 0 ? false : true
    
}

mylesson.push(lesson)

}


console.log(mylesson);

mylesson.forEach(lesson => console.log(`Lesson : ${lesson.name} Status : ${lesson.status}`)

)

mylesson
