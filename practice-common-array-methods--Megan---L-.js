// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],       // Drinks
  ["Croissant", "Muffin", "Bagel"]    // Pastries
];

// Task 2: Log the number of drinks and pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// Task 3: Access Orders Using Bracket Notation (hardcoded)
console.log("First drink:", orders[0][0]);
console.log("Last drink:", orders[0][2]);
console.log("First pastry:", orders[1][0]);
console.log("Last pastry:", orders[1][2]);
console.log("Second drink:", orders[0][1]);
console.log("Second pastry:", orders[1][1]);

// Task 4: Access Orders Dynamically with Variables
let category = 0; // 0 for drinks, 1 for pastries
let index = 1;    // second item
console.log("Selected order dynamically:", orders[category][index]);

// Task 5: Loop through all drinks dynamically
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink:", orders[0][i]);
}

// Task 6: Add a new order & track length
orders[0].push("Flat White");
console.log("Updated number of drinks:", orders[0].length);

// Use variables to log dynamically
let selectedCategory = 0; // drinks
let selectedIndex = 3;    // newly added "Flat White"
console.log("Dynamically selected order:", orders[selectedCategory][selectedIndex]);

