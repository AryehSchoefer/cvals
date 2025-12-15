import { ask } from "./client.js";

const response = await ask("What is 2 + 2? Answer with just the number.");
console.log("Response:", response);
