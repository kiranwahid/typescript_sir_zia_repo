// =========== Topic: step00d_assignability_error ============
var message = 'Hello World';
message = 2;
console.log(message);
// tsc app.ts
// The Output:
// 	app.ts:2:1 - error TS2322: Type 'number' is not assignable to type 'string'.
// 	2 message = 6;
//   	Found 1 error in app.ts:2
