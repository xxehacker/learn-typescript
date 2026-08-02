//! Functions in ts

// syntax : function functionName(parameters) : returnType { body }
// example
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(1, 2));

// example
function print(name: string): void {
  console.log(name);
}

// example
function print2(name: string): string {
  return name;
}

// example
function makeChai(
  type: "masala" | "giager" | "elaichi",
  quantity: number,
): string {
  return `${type} chai and quantity is ${quantity}`;
}

console.log(makeChai("masala", 2));

// example
function getChaiPrice(): number {
  return 10;
}

// example
function makeOrder(order: string) {
  if (!order) {
    return null;
  }
  console.log(order);
}

console.log(makeOrder("chai"));

// example
function logChai(): void {
  console.log("Chai is ready");
}

logChai();

// example of optional parameter
function updateChai(chai: { name: string; price: number; isHot?: boolean }) {
  chai.price = 10;
  chai.isHot = true;
}

updateChai({ name: "coffee", price: 20 }); //* output: { name: 'coffee', price: 20, isHot: true }

// example of default parameter
function orderChaiANDcoffe(
  name: string = "chai",
  quantity: number = 1,
  isHot: boolean = false,
): void {
  console.log(name, quantity, isHot);
}

orderChaiANDcoffe();
