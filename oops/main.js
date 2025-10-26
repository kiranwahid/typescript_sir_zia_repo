// =================== OOP (Object Oriented Programing) \=====================
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var Vehicle = /** @class */ (function () {
    function Vehicle(Name, Model) {
        this.name = Name;
        this.model = Model;
    }
    Vehicle.prototype.showInfo = function () {
        console.log(this.name);
        console.log(this.model);
    };
    return Vehicle;
}());
var Nani = /** @class */ (function () {
    function Nani(recipe) {
        this.recipe = recipe;
    }
    Nani.prototype.show = function () {
        for (var _i = 0, _a = this.recipe.ingredients; _i < _a.length; _i++) {
            var ingredient = _a[_i];
            console.log("Ingredients : ".concat(ingredient));
        }
    };
    return Nani;
}());
var Child = /** @class */ (function (_super) {
    __extends(Child, _super);
    function Child(recipe) {
        return _super.call(this, recipe) || this;
    }
    Child.prototype.show = function () {
        console.log("Recipe Name : ".concat(this.recipe.name));
        _super.prototype.show.call(this);
    };
    return Child;
}(Nani));
var dish1 = new Child({ name: "biryani", ingredients: ["chicken", "rice", "spices", "water"] });
var dish2 = new Child({ name: "custered", ingredients: ["milk", "custered powder", "almond", "pistacho"] });
dish1.show();
dish2.show();
