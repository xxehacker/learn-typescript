//! Union and Any in typescript

// Union Types (a|b)
// Syntax: type1 | type2 | type3
// A Union Type allows a value to be one of several types.
let id: string | number;

id = "user123";   // OK
id = 456;         // OK
// id = true;     // Error!

let apiResponse: "pending" | "success" | "error";

apiResponse = "success";
apiResponse = "pending";
apiResponse = "error";
// apiResponse = "loading";  //! Error because this is not in the union type
console.log(apiResponse);


//! Any Type
// any turns off all type checking. It means "this can be anything" — TypeScript will not complain about anything you do with it.
const orders1 = ['2','3','7','10']
let currentOrder1;

for(let order1 of orders1){
    if(order1 === "10"){
        currentOrder1 = order1;
        break
    }
}

console.log(`Your order of ${currentOrder1} is ready`)

// Example2 with any type
let value1: any = "hello";

value1 = 123;           // OK
value1 = { name: "John" }; // OK
value1 = [1, 2, 3];     // OK

value1.toUpperCase();   // No error (even if it could crash at runtime)
value1.push(4);         // No error
value1.xyz = "anything"; // No error

// Example3
function process(data: any) {
    console.log(data.name.toUpperCase()); // No compile error
}

process(42);        // Runtime Error! (number has no .name)

//! Union without any type
const orders2 = ['2','3','7','10']
let currentOrder2: string | undefined;

for(let order2 of orders2){
    if(order2 === "10"){
        currentOrder2 = order2;
        break
    }
}

console.log(`Your order of ${currentOrder2} is ready`)