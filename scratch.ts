import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

function addNumbers(firstNumber: number, secondNumber: number): number {
  return firstNumber + secondNumber;
}

async function main(): Promise<void> {
  let inputs: string[];

  if (stdin.isTTY) {
    const prompt = createInterface({ input: stdin, output: stdout });
    try {
      inputs = [
        await prompt.question("Enter the first number: "),
        await prompt.question("Enter the second number: "),
      ];
    } finally {
      prompt.close();
    }
  } else {
    let input = "";
    for await (const chunk of stdin) {
      input += chunk.toString();
    }
    inputs = input.split(/\r?\n/);
  }

  const firstInput = inputs[0]?.trim() ?? "";
  const secondInput = inputs[1]?.trim() ?? "";
  if (!firstInput || !secondInput) {
    throw new Error("Please enter a number for both prompts.");
  }

  const firstNumber = Number(firstInput);
  const secondNumber = Number(secondInput);
  if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    throw new Error("Please enter valid numbers.");
  }

  const result = addNumbers(firstNumber, secondNumber);
  console.log(`The sum of ${firstNumber} and ${secondNumber} is: ${result}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
