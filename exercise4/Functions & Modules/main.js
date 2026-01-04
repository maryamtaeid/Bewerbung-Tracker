import { add, subtract, pi } from "./mathUtils.js";

console.log("Addition: " + add(10, 5));         // 15
console.log("Subtraktion: " + subtract(10, 5)); // 5
console.log("Der Wert von pi ist: " + pi);      // 3.14159

import multiply from "./mathUtils.js";

console.log("Multiplikation: " + multiply(10, 5)); // 50

import { add as sum, subtract as diff } from "./mathUtils.js";

console.log("Summe: " + sum(20, 7));        // 27
console.log("Differenz: " + diff(20, 7));   // 13
