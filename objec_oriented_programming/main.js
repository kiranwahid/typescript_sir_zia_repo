// ================== Object Oriented Programming ====================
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
var Product = /** @class */ (function () {
    function Product(Name, Price, Brand) {
        this.name = Name;
        this.price = Price;
        this.brand = Brand;
    }
    Product.prototype.shoeDetails = function () {
        console.log("Product Name: ".concat(this.name, " Product Price: ").concat(this.price, "  Brand ").concat(this.brand));
    };
    return Product;
}());
var phone = new Product("iphoe", 1000000, "2014");
// console.log(phone);
// console.log(phone.name , phone.price);
phone.shoeDetails();
// creat a childcalss
var Television = /** @class */ (function (_super) {
    __extends(Television, _super);
    function Television(Name, Price, Brand, Size, Screen) {
        var _this = _super.call(this, Name, Price, Brand) || this;
        _this.size = Size;
        _this.screen_resolution = Screen;
        return _this;
    }
    Television.prototype.showTvDetals = function () {
        this.shoeDetails();
        console.log("Screen Size: ".concat(this.size, " Screen Resolution: ").concat(this.screen_resolution, " "));
    };
    return Television;
}(Product));
var tv = new Television("TCL", 1000000, "2015", 50, "4K");
console.log(tv instanceof Television);
console.log(tv instanceof Product);
tv.showTvDetals();
