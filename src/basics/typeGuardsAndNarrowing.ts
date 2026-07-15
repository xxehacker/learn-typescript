//! Type Narrowing & Type Guards in TS

// Type Narrowing: The process where TypeScript reduces a variable from a broad type (like string | number) to a more specific type (like string) after checking it.
// Type Guard: A condition (such as typeof, instanceof, or in) that helps TypeScript determine the variable's specific type.


//! 1. typeof Guard (most common)
function printLength(input: string | number) {
  if (typeof input === "string") {
    console.log(input.toUpperCase());
    console.log(input.length);
  } else {
    console.log(input.toFixed(2));
  }
}

printLength("hello");
printLength(12345.6789);


// 2. instanceof Guard (for classes)
class Dog {
  bark() { console.log("Woof!"); }
}

class Cat {
  meow() { console.log("Meow!"); }
}

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}

makeSound(new Dog());
makeSound(new Cat());

// 3. in Operator Guard (for objects)
type User = { name: string; email: string };
type Admin = { name: string; role: string };

function printInfo(person: User | Admin) {
  console.log(person.name);

  if ("email" in person) {
    console.log(person.email);
  } else {
    console.log(person.role);
  }
}

printInfo({ name: "Alice", email: "[EMAIL_ADDRESS]" });
printInfo({ name: "Bob", role: "admin" });


// 4. Real-world Example (API Response Handling)
type Success = { status: "success"; data: string };
type Error = { status: "error"; message: string };

function handleResponse(response: Success | Error) {
  if (response.status === "success") {
    console.log("Data:", response.data);
  } else {
    console.log("Error:", response.message);
  }
}

handleResponse({ status: "success", data: "User logged in successfully" });
handleResponse({ status: "error", message: "Invalid credentials" });

// 5. null & undefined checks (common in JavaScript)
function printUserId(id: string | null | undefined) {
  if (id) {
    console.log(id.toUpperCase());
  } else {
    console.log("No ID provided");
  }
}

printUserId("123");
printUserId(null);
printUserId(undefined);


// 6. Discriminated Union (common in Real-world Projects)
type chaiOrder1 = {
  type: string;
  sugar: number;
  milk: number;
};

type coffeeOrder1 = {
  type: string;
  sugar: number;
  milk: number;
  extraShot: boolean;
};

type order = chaiOrder1 | coffeeOrder1;

function printOrder(order: order) {
  console.log(order);

  if (order.type === "chai") {
    console.log(order.milk);
  }
}

printOrder({ type: "chai", sugar: 2, milk: 5 });