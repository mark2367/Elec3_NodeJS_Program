const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");
const calculator = require("./calculator");
const { isValidNumber, formatResult } = require("./utils");

async function askNumber(rl, label) {
  while (true) {
    const value = await rl.question(label);
    if (isValidNumber(value)) {
      return Number(value);
    }
    console.log("Invalid number. Please try again.");
  }
}

async function main() {
  const rl = readline.createInterface({ input, output });

  const operations = {
    "1": ["+", calculator.add],
    "2": ["-", calculator.subtract],
    "3": ["*", calculator.multiply],
    "4": ["/", calculator.divide],
    "5": ["^", calculator.power],
  };

  while (true) {
    console.log("\n=== Modular Calculator ===");
    console.log("1. Add");
    console.log("2. Subtract");
    console.log("3. Multiply");
    console.log("4. Divide");
    console.log("5. Power");
    console.log("6. Exit");
    const choice = await rl.question("Choose (1-6): ");

    if (choice === "6") {
      console.log("Goodbye!");
      break;
    }

    if (!operations[choice]) {
      console.log("Invalid choice. Please choose 1 to 6.");
      continue;
    }

    const a = await askNumber(rl, "First number: ");
    const b = await askNumber(rl, "Second number: ");
    const [symbol, operation] = operations[choice];

    try {
      const result = operation(a, b);
      console.log(formatResult(a, symbol, b, result));
    } catch (error) {
      console.log("Error:", error.message);
    }
  }

  rl.close();
}

main();
