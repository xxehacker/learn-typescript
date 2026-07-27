// Types
// Defination:  A type is a custom name for a JavaScript primitive, object, or function. You can create a new type by using the type keyword.

// Interface
// Defination: An interface is a contract that specifies the structure of an object. You can create an interface by using the interface keyword.

// Syntax
type User = {
    id: number,
    name: string
}

interface User1 {
    id: number,
    name: string
}

// Differences between type and interface in TS

// 1. type is a keyword, interface is a keyword
// 2. type is a primitive, interface is an object
// 3. type is a name for a primitive, interface is a name for an object

// example of type
type TeaRecipe = {
    water: number,
    milk: number,
    sugar: number,
    tea: number
}

class MasalaChai implements TeaRecipe {
    water= 100;
    milk= 50;
    sugar= 20;
    tea=10;
}

interface CupSize {
    size: "small" | "medium" | "large"
}

class Chai implements CupSize {
    size: "small" | "medium" | "large" = "medium";
}


// type Response = {ok:true} | {ok:false}
// class myRes immplements Response {
//     ok:boolean = true;
// } 
// not working 


// example of union
type Teatype = "masala" | "giager" | "lemon"

function orderChai(type: Teatype) {
    switch (type) {
        case "masala":
            return "masala chai"
        case "giager":
            return "giager chai"
        case "lemon":
            return "lemon chai"
    }
}

orderChai("masala")


// Example of intersection 1
type BaseChai = {teaLevel: number}
type Extra = {masala: number}

type masalaChai1 = BaseChai & Extra

const cup: masalaChai1 = {
    teaLevel: 10,
    masala: 10
}

// Example of intersection 2
type user = {
    username: string,
    bio?: string 
}
type personalDetails = {
    age: number,
    location: string
}

type extendedUser = user & personalDetails

const user1: extendedUser = {
    username: "bordoloi",
    age: 25,
    location: "guwahati"
}

// Example of readonly
type Config = {
    readonly host: string
    port?: number
    username?: string
    password?: string
}

const serverConfig: Config = {
    host: "localhost",
    username: "bordoloi"
}

// serverConfig.host = "127.0.0.1" - Cannot assign to 'host' because it is a read-only property.
