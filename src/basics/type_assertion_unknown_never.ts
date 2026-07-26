// Type accertion

// Defination: Type assertion is a way to tell TypeScript that you know better than it what a value's type is. TypeScript will not recheck this assertion at runtime.

// Syntax

// let value: any = "hello";
// let length: number = (<string>value).length;
// let length: number = (value as string).length;

// 1. example
const response: any = "hello";
const numericLength = (response as string).length;

console.log(numericLength);

// 2. example
const input = document.getElementById("username") as HTMLInputElement;

console.log(input.value);

// 3. Object assertion
type User = {
  id: number;
  name: string;
};

const data = JSON.parse(response) as User;

// 4. example
type Book = {
  title: string;
  pages: number;
};

const bookString = '{"title":"hello","pages":100}';
const bookObject = JSON.parse(bookString) as Book;

console.log(bookObject.title);

// 5. example : any , unknown

let value: any;
value = "mridu";
value = [1, 2, 3];
value = 2.5;
value = { a: 1, b: 2 };
value.toUpperCase();

let newValue: unknown;
newValue = "hello";
newValue = 1;
newValue = true;
newValue = [1, 2, 3];
newValue = { a: 1, b: 2 };
// newValue.toUpperCase() //! error in ts
if (typeof newValue === "string") {
  newValue.toUpperCase();
}

// 6. Example
try {
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
  console.log(error);
}

// 7. Example
const data1:unknown = "hello"
const strData: string = data1 as string

// 8. example

type Role = "admin" | "guest" | "super-admin";

function redirectBaseOnRole(role: Role):void {
    if(role === "admin"){
        console.log("redirect to admin dashboard")
        return
    }
    if(role === "guest"){
        console.log("redirect to guest dashboard")
        return
    }
    if(role === "super-admin"){
        console.log("redirect to super admin dashboard")
        return
    }
    role
}


// 9. example

function neverReturn():never {
    throw new Error("Error")
}