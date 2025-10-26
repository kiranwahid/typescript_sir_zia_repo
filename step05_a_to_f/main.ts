// ================= Topic: step05a_objects =================

// let person = {
//     name : "kiran",
//     age : 24,
//     color : "gandoomi",
//     hobbies : ["cooking","coding","reading"],
//     address : {
//         city : "karachi",
//         street : 1
//     },
//     showInfo : function(){
//        console.log( this.name);
//        console.log( this.age);
//        console.log( this.color);
//        console.log( this.hobbies);
//        console.log( this.address);
       
//     }

// }

// person.name = "kiran wahid",
// person.showInfo()
// for (let value in person) {
//     console.log(value);
    
// }

// let key  = Object.keys(person)
// console.log(key);
// let value = Object.values(person);
// console.log(value);

// console.log(person);
// console.log(person.name);
// console.log(person["hobbies"]);


// structural typing

// let object1 = {
//     name : "kiran",
// }


// let object2 = {
//     name : "kanwal",
//     age : 26
// }


// object1 = object2


// object2 = object1





// interface Person1 {

// }

// interface Person2 extends Person1 {

// }



// function checkCompalibility(obj : {name : string}){
//     return obj.name;

// }

// let person = {
//     name : "kiran",
//     age : 24,
// }
// checkCompalibility(person)



// function checkCompalibility(obj : {name : string}){
//     return obj.name;

// }


// checkCompalibility({name : "kiran" , age : 24})// Error: Object literal may only specify known properties, and 'age' does not exist in type '{ name: string; }'.



// interface Pet {
// name : string
// }

// class Cat {
//     name : string;
//     sound : string;
//     color : string

//     constructor(Name :string , Sound : string , Color){
//        this.name = Name;
//        this.sound = Sound ;
//        this.color = Color
//     }

// showInfo(){
//     console.log(`Name: ${this.name}`);
//     console.log(`Color: ${this.color}`);
//     console.log(`Sound: ${this.sound}`);
    
    
    
// }


// }


// let cat1 :Pet ;
// cat1 = new Cat("fluffy", "white")

// let cat1 = new Cat("mano" , "mew mew" , "green");

// cat1.showInfo()
// let cat2 = new Cat("mini" , "mew mew" , "black");
// console.log(cat1);
// console.log(cat2);



// duck typing

let duck = {
    sound : function () {
        console.log("quack quack");
        
    },

    talent : "swiming",
}


let mullad = {
    sound : function () {
        console.log("quack quack");
        
    },

    talent : "swiming",
}