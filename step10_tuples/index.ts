// ================= topic: Tuples ======================

let arr : number[]= [1,2,3,4,5];

let mixarr : (string | number | boolean)[] = [2,4,6,8 , "kiran" , "muskan" , true , false]


// let myTuple : [string , number , boolean] = ["kiran" , 24 , true];
// console.log(myTuple);
// myTuple.push("mango")
// console.log(myTuple);


// type structure = readonly [string , number , boolean , string[]?]

// let arr1:structure= [ "kiran" ,24 ,   true]
// console.log(arr1);

// arr1.push("mehak")
// console.log(arr1);

// let arr2 :structure= [ "kanwal" , 26 ,  false]
// let arr3 : structure = ["muskan", 23 , true]

// let obj:{name :string , age : number} = {
//     name : "kiran",
//     age :24
// }


// type structure = readonly [string , number , boolean , string[]?]

// let arr1:structure= [ "kiran" ,24 ,   true]
// console.log(arr1);

// arr1 = ["kanwal" , 26 , true]
// console.log(arr1);


// nested array



// type Structure = [
//     {
//         name: string,
//         age: number,
//         hobbies: [string , number , boolean],
//         address: {city: string, street: number}
//     },
//     {
//         name: string,
//         age: number,
//         hobbies: string[],
//         address: {city: string, street: number}
//     }

// ]

// let array1:Structure = [
//     {
//         name : "kiran",
//         age : 24,
//         hobbies : ["cooking" , 1 , true],
//         address : {
//             city : "karachi",
//             street : 1
//         }
//     },
//     {
//         name : "kanwal",
//         age : 26,
//         hobbies : ["cooking" , "reading" , "travling"],
//         address : {
//             city : "karachi",
//             street : 9
//         }
//     }
// ]

// console.log(array1);

// let nameArray: [firstName , LastName ]= ["noor" , "ayat"];


// destrctrcting

type Structure = [
    {
        name: string,
        age: number,
        hobbies: [string , number , boolean],
        address: {city: string, street: number}
    },
    {
        name: string,
        age: number,
        hobbies: string[],
        address: {city: string, street: number}
    }

]

let [obje1 , obj2]:Structure = [
    {
        name : "kiran",
        age : 24,
        hobbies : ["cooking" , 1 , true],
        address : {
            city : "karachi",
            street : 1
        }
    },
    {
        name : "kanwal",
        age : 26,
        hobbies : ["cooking" , "reading" , "travling"],
        address : {
            city : "karachi",
            street : 9
        }
    }
]

console.log(obj2.address.city);

