// ================= Topic: Tuples And Array =====================

// let my_friends : string[] = ["kiran" , "muskan" , "kanwal" , "mehak"];

// console.log(my_friends);


// let numbers : number[] = [1,2,3,4,5];
// console.log(numbers);

// let booleans : boolean[] = [true , false]
// console.log(booleans);

// let mixedArray : any[] = [1, "cat" , true]
// console.log(mixedArray);


// let nestedArray : any[] = [ ["Apple" , "Banana" , "Orange"], [true , false], [1,2,3,4] ,];

// console.log(nestedArray);

// let arrayObj : any[] = [
//     {
//      name : "kiran" ,age : 24 , gender : "female" 
//     },
//     {
//     make : "toyota" , model : "land crusier" , year : 2022
// }
// ] 

// console.log(arrayObj);



// ============= Tuples ===================

type shelveRule = readonly [number , number , string , boolean ];

let shelve : shelveRule = [1 , 2 , "cat" , true ];
console.log(shelve[2]);

// shelve.push("manno"); // Property 'push' does not exist on type 'shelveRule"
// console.log(shelve);

//  shelve.forEach(valueInSelve => console.log(valueInSelve));
// let filteredvalue = shelve.filter(value => typeof value === "number");
// console.log(filteredvalue);


// callback is a function pases as an argument to another function







