// ================= Topic: acync , callback hell , function overload ==================
function greet(param1, param2, param3) {
    return "".concat(param1, " ").concat(param2, " ").concat(param3 !== null && param3 !== void 0 ? param3 : 0);
}
console.log(greet(1, "hello"));
console.log(greet("kanwal", 2));
console.log(greet(4, true));
