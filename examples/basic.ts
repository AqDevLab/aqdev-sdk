import {
  normalizeString,
  validateEmail
} from "../src/index.js";

// Example 1: Normalize a string
const message = normalizeString("  Hello AqDev SDK  ");

console.log("Normalized:", message);

// Example 2: Convert to lowercase
const username = normalizeString("AqDevLab", {
  lowercase: true
});

console.log("Username:", username);

// Example 3: Validate an email
const email = "developer@example.com";

console.log("Valid email:", validateEmail(email));
