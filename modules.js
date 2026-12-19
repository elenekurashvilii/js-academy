// This file contains functions that are shared with script.js.

export const academyName = "JS Academy";

export function greet(name) {
  return `გამარჯობა, ${name}! კეთილი იყოს შენი მობრძანება ${academyName}-ში.`;
}

export function addNumbers(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

const academyMessage = "ეს შეტყობინება modules.js ფაილიდან მოვიდა.";

export default academyMessage;