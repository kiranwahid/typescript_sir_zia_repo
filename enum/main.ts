// =================== Topic: Enums =====================

// string enum
// enum Trafic_Light_Color {
//     color1 = "Red",
//     color2 = "Yellow",
//     color3 = "Green"
// }
// console.log(Trafic_Light_Color.color2);


// Trafic_Light_Color.color1 = "blue" // Error Cannot assign to 'color1' because it is a read-only property

// Numeric Enum

// enum Direction {
//     Nourth = 1,
//     East,
//     West,
//     South
// }

// console.log(Direction);


// Hetrogenous enum

// enum Mix {
// Name = "kiran",
// ID = 2345

// }
// console.log(Mix);


// enum Mix {
//     Name = "kiran",
//     ID = 3,
//     age,
    
//     }
//     console.log(Mix);


// Comuting enum

// enum Calculation {
//     num1 = 1,  // 1
//     num2 = num1 / num1, // 1
//     num3 = num1 - 2, // -1
//     num4 = 2 * 2, // 4
//     num5 = 2 % 2,  // 0
//     num6 = num4 ** 2 //  16

// }

// console.log(Calculation.num1);
// console.log(Calculation.num2);
// console.log(Calculation.num3);
// console.log(Calculation.num4);
// console.log(Calculation.num5);
// console.log(Calculation.num6);


// const enum 

// const enum Direction {
//     Nourth = 1,
//     East,
//     West,
//     South
// }

// console.log(Direction.Nourth);


// Ambient enum
declare enum Direction {
    Nourth ,
    East,
    West = 2 ,
    South
}

console.log(Direction.Nourth);
































