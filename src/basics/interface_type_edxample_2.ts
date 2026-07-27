// In TypeScript, both type and interface are used to define the shape of objects, but they have some important differences

// 1. Interface
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "mridu",
  email: "mridu@gmail.com"
};


// Extending Interfaces
interface Admin extends User {
  role: string;
}

const admin: Admin = {
  id: 1,
  name: "mridu",
  email: "mridu@gmail.com",
  role: "admin"
};



// Declaration Merging
interface Person {
  name: string;
}

interface Person {
  age: number;
}

const PersonDetails: Person = {
  name: "Mridu",
  age: 25
};


// 2. Type Alias 
type UserType = {
  id: number;
  name: string;
  email: string;
};

// Extending Types
type AdminType = UserType & {
  role: string;
};

const adminType: AdminType = {
  id: 1,
  name: "mridu",
  email: "mridu@gmail.com",
  role: "admin"
};

// Union Types  
// Only type can easily define unions.

type Status = "success" | "error" | "loading";
const status: Status = "success";

// Tuples 

type TupleType = [number, string, boolean];
const tuple: TupleType = [1, "hello", true];

// Primitive Aliases
type String = string;
type Number = number;
type Boolean = boolean;

const string: String = "hello";
const number: Number = 1;
const boolean: Boolean = true;
console.log(string, number, boolean);


// Function Example
// Interface
interface Add {
  (a: number, b: number): number;
}

const add: Add = (a, b) => a + b;

// Type 
type AddType = (a: number, b: number) => number;
const addType: AddType = (a, b) => a + b;

// When to Use Which?
/*
Use interface when:
Defining object structures.
Building classes and OOP-style applications.
You want declaration merging.
*/

/*
Use type when:
Creating unions, intersections, tuples, or primitive aliases.
Combining multiple types
*/