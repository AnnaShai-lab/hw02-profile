// profile.js - my profile card

//  (const)
const firstName = "Ani";
const city = "Tbilisi";

//  (let)
let age = 29;
let sessionsDone = 2;
let isStudent = true;

// Update a let variable
sessionsDone = sessionsDone + 1;

// Print profile card using template literal
console.log(`--- Profile Card ---
Name: ${firstName}
City: ${city}
Age: ${age}
Completed Sessions: ${sessionsDone}
Active Student: ${isStudent}`);

// Print typeof for three variables
console.log("--- Data Types ---");
console.log("firstName type:", typeof firstName);
console.log("sessionsDone type:", typeof sessionsDone);
console.log("isStudent type:", typeof isStudent);