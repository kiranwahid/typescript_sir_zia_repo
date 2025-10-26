// ================= topic: Tuples ======================
var arr = [1, 2, 3, 4, 5];
var mixarr = [2, 4, 6, 8, "kiran", "muskan", true, false];
var _a = [
    {
        name: "kiran",
        age: 24,
        hobbies: ["cooking", 1, true],
        address: {
            city: "karachi",
            street: 1
        }
    },
    {
        name: "kanwal",
        age: 26,
        hobbies: ["cooking", "reading", "travling"],
        address: {
            city: "karachi",
            street: 9
        }
    }
], obje1 = _a[0], obj2 = _a[1];
console.log(obj2.address.city);
