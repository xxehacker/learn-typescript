//! Type Annotations (Explicit Typing) 
// This is when you manually tell TypeScript what type a variable, parameter, or function return should have.

// Variables
let age: number = 25;
let name1: string = "bordoloi";
let isActive: boolean = true;
let scores: number[] = [90, 85, 95];        // array of numbers
let person: { name: string; age: number } = { name: "Bob", age: 30 };

// Function parameters and return type
function add(a: number, b: number): number {
    return a + b;
}

const result = add(5, 10); // result is inferred as number

//! Type Inference (Automatic Typing)
// TypeScript is smart! When you assign a value immediately, it automatically infers (guesses) the type.
let count = 10;           // inferred as number
let fullname = "Sarah";   // inferred as string
let isLoggedIn = false;   // inferred as boolean

let fruits = ["apple", "banana", "mango"];  // inferred as string[]

// Function with no annotations - still works!
function multiply(x: number, y: number) {
    return x * y;   // return type inferred as number
}

const product = multiply(4, 6); // product is inferred as number

// Inference in objects and arrays: TypeScript
const user = {
    id: 1,
    name: "Emma",
    active: true
}; 

//! Real-world Example 
// Using both annotation and inference

// Type annotation for function
function createUser(name: string, age: number) {
    return {
        name,           // inferred as string
        age,            // inferred as number
        joined: new Date()  // inferred as Date
    };
}

// No need to annotate the return value - TypeScript infers it
const newUser = createUser("Mike", 28);

// newUser has type: { name: string; age: number; joined: Date }
console.log(newUser.name.toUpperCase()); // Works safely