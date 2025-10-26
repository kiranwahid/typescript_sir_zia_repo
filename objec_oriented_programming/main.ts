// ================== Object Oriented Programming ====================

// class
// bluePrint === class
// the properties are not blueprint


interface INTERFACEPRODUCT {
name : string;
price : number;
brand : string;
}


class Product  implements INTERFACEPRODUCT{
    name : string;
    price : number;
    brand : string


    constructor (Name : string , Price : number ,Brand : string) {
        this.name = Name;
        this.price = Price;
        this.brand = Brand



    }

    
shoeDetails(){
    console.log(`Product Name: ${this.name} Product Price: ${this.price}  Brand ${this.brand}`);
    
}
}

let phone = new Product("iphoe", 1000000, "2014");
// console.log(phone);
// console.log(phone.name , phone.price);

phone.shoeDetails()

// creat a childcalss

class Television extends Product{
size : number;
screen_resolution : string
constructor (Name : string , Price : number ,Brand : string, Size : number , Screen: string){
super(Name,Price,Brand)

this.size = Size;
this.screen_resolution = Screen
}
showTvDetals(){
    this.shoeDetails();
    console.log(`Screen Size: ${this.size} Screen Resolution: ${this.screen_resolution} `);
    
}

}

let tv = new Television("TCL",1000000,"2015",50,"4K");
console.log(tv instanceof Television);
console.log(tv instanceof Product);



tv.showTvDetals()