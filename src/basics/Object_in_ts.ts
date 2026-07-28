// Object discussion in Typescript

let tea: {
  name: string;
  price: number;
  quantity: number;
};

tea = {
  name: "green tea",
  price: 10,
  quantity: 5,
};

console.log(tea.name);
console.log(tea.price);
console.log(tea.quantity);

//  example of object in typescript

type Car = {
  name: string;
  price: number;
  manufacturer: string;
  year: number;
  tags: string[];
};

const myCar: Car = {
  name: "BMW",
  price: 100000,
  manufacturer: "Germany",
  year: 2022,
  tags: ["fast", "luxury"],
};

console.log(myCar.name);
console.log(myCar.price);
console.log(myCar.manufacturer);
console.log(myCar.year);
console.log(myCar.tags);

// example
type cup2 = { size: string };
let smallCup: cup2 = { size: "small" };

let bigCup = { size: "large", material: "steel" };
console.log(smallCup); // {size: "small"}
console.log(bigCup); // {size: "large",material: "steel"}

smallCup = bigCup;

console.log(smallCup); // {size: "large",material: "steel"}
console.log(bigCup); // {size: "large",material: "steel"}

// example of type assertion
type brew = { brewTime: number };
const coffee = { brewTime: 5, beans: "Arabica" };
const chaibrew: brew = coffee;
console.log(chaibrew);

// example of intersection
type Item = {
  name: string;
  quantity: number;
};
type address = {
  street: string;
  city: string;
  state: string;
  zip: number;
};
type Order = {
  id: string;
  items: Item[];
  address: address;
};

// exazmple of partial
type chai = {
  name: string;
  price: number;
  isHot: boolean;
};

const updateChai = (updates: Partial<chai>) => {
  console.log("Updated chai:", updates);
};

updateChai({ price: 10 });
updateChai({ isHot: true });

// example of required
type chaiOrder = {
  name?: string;
  quatity?: number;
};
const placeOrder = (order: Required<chaiOrder>) => {
  console.log("Order placed:", order);
};

placeOrder({ name: "chai", quatity: 2 });

// example of readonly
type chaiOrder2 = {
  name: string;
  quatity: number;
};
const placeOrder2 = (order: Readonly<chaiOrder2>) => {
  console.log("Order placed:", order);
  // Cannot assign to 'quatity' because it is a read-only property
  // order.name = "chai"
  // order.quatity = 2
};

placeOrder2({ name: "chai", quatity: 2 });

// example of pick
type chaiOrder3 = {
  name: string;
  quatity: number;
  milk: number;
};
const placeOrder3 = (order: Pick<chaiOrder3, "name" | "quatity">) => {
  console.log("Order placed:", order);
  order.name = "chai";
  order.quatity = 2;
  // Property 'milk' does not exist on type 'Pick<chaiOrder3, "name">'
  // order.milk = 1
};

// Object literal may only specify known properties, and 'milk' does not exist in type 'Pick<chaiOrder3, "name" | "quatity">'
// placeOrder3({ name: "chai", quatity: 2 , milk: 1});

placeOrder3({ name: "chai", quatity: 2 }); // working
