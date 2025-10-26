// ================= Topic: step05a_objects =================
var Cat = /** @class */ (function () {
    function Cat(Name, Sound, Color) {
        this.name = Name;
        this.sound = Sound;
        this.color = Color;
    }
    Cat.prototype.showInfo = function () {
        console.log("Name: ".concat(this.name));
        console.log("Color: ".concat(this.color));
        console.log("Sound: ".concat(this.sound));
    };
    return Cat;
}());
var cat1 = new Cat("mano", "mew mew", "green");
cat1.showInfo();
// let cat2 = new Cat("mini" , "mew mew" , "black");
// console.log(cat1);
// console.log(cat2);
