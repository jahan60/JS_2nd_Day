let num =5;
if (num>0) {
    console.log("the number is positive")
}else if (num < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}

let num1 = 120;

if (num1 > 100) {
    console.log("The number is positive and greater than 100");
} else if (num1 > 0) {
    console.log("The number is positive but less than 100");
} else if (num1 < 0) {
    console.log("The number is negative");
} else {
    console.log("The number is zero");
}

let grade = 70; 

if (grade >= 90) {
    console.log("A");
} else if (grade >= 80) {
    console.log("B");
} else if (grade >= 70) {
    console.log("C");
} else if (grade >= 55) {
    console.log("D");
} else {
    console.log("F");
}

// Part 1: Growing Pains

// Garden setup
const radius = 5;
const area = Math.PI * radius * radius;   // area of the circle
const spacePerPlant = 0.8;
const maxPlants = area / spacePerPlant;   // maximum plants that fit

// growth for weeks 1, 2, and 3
const startingPlants = 20;

let week = 1;
let plantCount = startingPlants * (2 ** week);
console.log("Week " + week + ": " + plantCount + " plants");
if (plantCount > 0.8 * maxPlants) {
  console.log("Decision: Prune");
} else if (plantCount >= 0.5 * maxPlants) {
  console.log("Decision: Monitor");
} else {
  console.log("Decision: Plant");
}
console.log("------");

week = 2;
plantCount = startingPlants * (2 ** week);
console.log("Week " + week + ": " + plantCount + " plants");

console.log("------");

week = 3;
plantCount = startingPlants * (2 ** week);
console.log("Week " + week + ": " + plantCount + " plants");

console.log("------");