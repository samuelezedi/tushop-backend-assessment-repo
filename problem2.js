/**
 * Problem 2: Goodie Distribution
 * 
 * Distribute N goodies among M employees such that the difference
 * between the highest and lowest priced goodies is minimized.
 * 
 * Input: Read from file (sample_input.txt)
 * Output: Write to file (sample_output.txt)
 */

const fs = require('fs');
const path = require('path');

/**
 * Parse input file to extract number of employees and goodies with prices
 * @param {string} filePath - Path to input file
 * @returns {Object} {numEmployees, goodies: [{name, price}]}
 */
function parseInputFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n').map(line => line.trim()).filter(line => line);

    let numEmployees = 0;
    const goodies = [];
    let readingGoodies = false;

    for (const line of lines) {
      if (line.startsWith('Number of employees:')) {
        const match = line.match(/Number of employees:\s*(\d+)/);
        if (match) {
          numEmployees = parseInt(match[1]);
        }
      } else if (line.startsWith('Goodies and Prices:')) {
        readingGoodies = true;
      } else if (readingGoodies && line.includes(':')) {
        // Parse goodie line: "Name: Price"
        const parts = line.split(':');
        if (parts.length === 2) {
          const name = parts[0].trim();
          const price = parseInt(parts[1].trim());
          if (!isNaN(price)) {
            goodies.push({ name, price });
          }
        }
      }
    }

    return { numEmployees, goodies };
  } catch (error) {
    console.error('Error reading input file:', error.message);
    throw error;
  }
}

/**
 * Find the subset of goodies that minimizes price difference
 * @param {Array} goodies - Array of {name, price}
 * @param {number} numEmployees - Number of employees
 * @returns {Object} {selectedGoodies, minDifference}
 */
function findOptimalDistribution(goodies, numEmployees) {
  if (goodies.length < numEmployees) {
    throw new Error('Not enough goodies for all employees');
  }

  // Sort goodies by price
  const sortedGoodies = [...goodies].sort((a, b) => a.price - b.price);

  let minDifference = Infinity;
  let bestSelection = [];

  // Use sliding window approach: for each possible starting point,
  // select numEmployees consecutive goodies (since they're sorted by price)
  for (let i = 0; i <= sortedGoodies.length - numEmployees; i++) {
    const selection = sortedGoodies.slice(i, i + numEmployees);
    const difference = selection[numEmployees - 1].price - selection[0].price;

    if (difference < minDifference) {
      minDifference = difference;
      bestSelection = selection;
    }
  }

  return {
    selectedGoodies: bestSelection,
    minDifference: minDifference
  };
}

/**
 * Format output string
 * @param {Object} result - Result from findOptimalDistribution
 * @returns {string} Formatted output
 */
function formatOutput(result) {
  let output = 'The goodies selected for distribution are:\n';
  
  // Sort selected goodies by price for output
  const sorted = [...result.selectedGoodies].sort((a, b) => a.price - b.price);
  
  for (const goodie of sorted) {
    output += `${goodie.name}: ${goodie.price}\n`;
  }
  
  output += `And the difference between the chosen goodie with highest price and the lowest price is ${result.minDifference}`;
  
  return output;
}

/**
 * Write output to file
 * @param {string} filePath - Path to output file
 * @param {string} content - Content to write
 */
function writeOutputFile(filePath, content) {
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Output written to ${filePath}`);
  } catch (error) {
    console.error('Error writing output file:', error.message);
    throw error;
  }
}

/**
 * Main function
 * @param {string} inputFilePath - Path to input file
 * @param {string} outputFilePath - Path to output file
 */
function main(inputFilePath, outputFilePath) {
  try {
    // Parse input
    const { numEmployees, goodies } = parseInputFile(inputFilePath);

    if (numEmployees <= 0) {
      throw new Error('Invalid number of employees');
    }

    if (goodies.length === 0) {
      throw new Error('No goodies found in input file');
    }

    // Find optimal distribution
    const result = findOptimalDistribution(goodies, numEmployees);

    // Format and write output
    const output = formatOutput(result);
    writeOutputFile(outputFilePath, output);

    console.log('Processing completed successfully!');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Run the program
if (require.main === module) {
  // Get input and output file paths from command line arguments
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.error('Usage: node problem2.js <input_file> <output_file>');
    console.error('Example: node problem2.js sample_input.txt sample_output.txt');
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1];

  main(inputFile, outputFile);
}

module.exports = {
  parseInputFile,
  findOptimalDistribution,
  formatOutput,
  writeOutputFile
};

