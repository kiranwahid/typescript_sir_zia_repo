// =================== OOP (Object Oriented Programing) \=====================

// pillars of OOP (Object Oriented Programing) 
// abstraction
// inheritance
// polymorphism
// encapsulation


// paradigm
// the way of writing your code
// functional programming => function
// object oriented programming => object



// blue prints

// class Person{
//     name : string;
//     age : number
//     constructor (Name : string , Age : number){
//         this.name = Name
//         this.age = Age
//     }
//     showInfo(){
//         return console.log(`My name is ${this.name} and i am ${this.age} yeard old!`);
        
//     }
// }

// let Person1 = new Person("Kanwal" , 26);
// console.log(Person1);
// Person1.showInfo()


// ================= 4 pillars of OOP(Obeject Oriented Programming)


// 01. Encapsulation

// 02. inheritance

// class Parent {
//     name : string
//     age : number
//     // eye_color : string

//     constructor(Name : string , Age : number){
//         this.name = Name
//         this.age = Age
//     }

// showInfo(){
//     console.log(`Name : ${this.name} 
//  Age : ${this.age}`);
    
// }
// }

// // let person1 = new Parent("Wahid" , 67)
// // person1.showInfo()

// class Child  extends Parent{


//     constructor(Name : string , Age : number){
//         super(Name , Age)
//         this.name = Name
//         this.age = Age
//     }
//     show(){
//         this.showInfo()
//     }
// }


// let child1 = new Child("Anaya" , 2);
// child1.showInfo()


// interface Rules{
//     name : string
//     price : number
//     showInfo : () => void 
// }

// class Product implements Rules {
//    public name: string 
//     public price: number
//    private  IME : number = 12345
//    protected OS : string = "Samsung os"
//     constructor(Name : string , Price : number){
//         this.name = Name
//         this.price = Price
//     }
//     showInfo(){
//         console.log(`Name : ${this.name}  Price : ${this.price} IME : ${this.IME}`);
        
//     }

// }
// class childProduct extends Product{

//     constructor(Name : string , Price : number){
// super(Name , Price)
// this.name = Name
// this.price = Price
//     }

//     showDetails(){
//         this.showInfo()
//     }
// // }

// let laptop = new childProduct("Dell" , 2000000)

// laptop.showDetails()


// Abstraction...

abstract class Vehicle {
name : string;
model : number

constructor(Name : string , Model : number){
    this.name = Name
    this.model = Model
}


showInfo(){
console.log(this.name);
console.log(this.model);


}

}

// let car = new Vehicle


// class Car extends Vehicle{

//     constructor(Name : string , Model : number){
//         super(Name , Model)
//     }
//     move() : void{
// super.showInfo()
//     }
// }

// let car1 = new Car("Mercedes" , 2022);
// car1.showInfo()


type Recipe =  {
    name : string;
    ingredients : string[]
}


interface NaniRecipe {
    recipe : Recipe
    show : () => void
}



abstract class Nani implements NaniRecipe{
recipe: Recipe;
constructor(recipe : Recipe){
    this.recipe = recipe
}

show(){
    for (let ingredient  of this.recipe.ingredients) {
        console.log(`Ingredients : ${ingredient}`);
        
    }
}
}


class Child extends Nani {
    constructor(recipe : Recipe){
        super(recipe)
    }

show(){
console.log(`Recipe Name : ${this.recipe.name}`);
super.show()

}

}



let dish1 = new Child({name : "biryani" , ingredients : ["chicken" , "rice" , "spices" ,"water"]})

let dish2 = new Child({name : "custered" , ingredients : ["milk" , "custered powder" , "almond" ,"pistacho"]})

dish1.show()
dish2.show()



