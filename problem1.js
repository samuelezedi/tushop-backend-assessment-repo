/**
 * Problem 1: Job Scheduling (Weighted Interval Scheduling)
 * 
 * Given a list of jobs with start time, end time, and profit,
 * find the maximum profit John can earn by selecting non-overlapping jobs.
 * 
 * Returns: [number of jobs left, earnings for other employees]
 */

// Read input from stdin
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

/**
 * Convert HHMM time string to minutes since midnight
 * @param {string} timeStr - Time in HHMM format (e.g., "0900")
 * @returns {number} Minutes since midnight
 */
function timeToMinutes(timeStr) {
  const hours = parseInt(timeStr.substring(0, 2));
  const minutes = parseInt(timeStr.substring(2, 4));
  return hours * 60 + minutes;
}

/**
 * Find the latest job that doesn't conflict with job at index i
 * Uses binary search for efficiency
 * @param {Array} jobs - Array of jobs sorted by end time
 * @param {number} i - Current job index
 * @returns {number} Index of latest non-conflicting job, or -1 if none
 */
function findLatestNonConflictingJob(jobs, i) {
  let low = 0;
  let high = i - 1;
  let result = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (jobs[mid].endMinutes <= jobs[i].startMinutes) {
      result = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return result;
}

/**
 * Calculate maximum profit using dynamic programming
 * @param {Array} jobs - Array of jobs with start, end, profit
 * @returns {Object} {maxProfit, selectedJobs}
 */
function calculateMaxProfit(jobs) {
  // Sort jobs by end time
  const sortedJobs = jobs.map((job, index) => ({
    ...job,
    originalIndex: index
  })).sort((a, b) => a.endMinutes - b.endMinutes);

  const n = sortedJobs.length;
  
  // DP array: dp[i] = maximum profit achievable with first i jobs
  const dp = new Array(n).fill(0);
  
  // Track which jobs are selected
  const selected = new Array(n).fill(false);
  
  // Base case: first job
  dp[0] = sortedJobs[0].profit;
  selected[0] = true;

  for (let i = 1; i < n; i++) {
    // Profit if we include current job
    let includeProfit = sortedJobs[i].profit;
    const latestNonConflicting = findLatestNonConflictingJob(sortedJobs, i);
    
    if (latestNonConflicting !== -1) {
      includeProfit += dp[latestNonConflicting];
    }

    // Profit if we exclude current job
    const excludeProfit = dp[i - 1];

    // Choose the option with higher profit
    if (includeProfit > excludeProfit) {
      dp[i] = includeProfit;
      selected[i] = true;
    } else {
      dp[i] = excludeProfit;
      selected[i] = false;
    }
  }

  // Reconstruct selected jobs
  const selectedJobs = [];
  let i = n - 1;
  while (i >= 0) {
    if (selected[i]) {
      selectedJobs.push(sortedJobs[i].originalIndex);
      const latestNonConflicting = findLatestNonConflictingJob(sortedJobs, i);
      if (latestNonConflicting !== -1) {
        i = latestNonConflicting;
      } else {
        break;
      }
    } else {
      i--;
    }
  }

  return {
    maxProfit: dp[n - 1],
    selectedCount: selectedJobs.length
  };
}

/**
 * Main function to process input and calculate results
 */
function main() {
  const jobs = [];
  let lineCount = 0;
  let numJobs = 0;
  let currentJob = {};

  rl.on('line', (line) => {
    const trimmedLine = line.trim();

    if (lineCount === 0) {
      // First line: number of jobs
      numJobs = parseInt(trimmedLine);
      if (isNaN(numJobs) || numJobs < 0 || numJobs >= 100) {
        console.error('Invalid number of jobs');
        rl.close();
        return;
      }
      lineCount++;
    } else {
      // Process job data (3 lines per job: start, end, profit)
      const jobLineIndex = (lineCount - 1) % 3;

      if (jobLineIndex === 0) {
        // Start time
        currentJob.startTime = trimmedLine;
        currentJob.startMinutes = timeToMinutes(trimmedLine);
      } else if (jobLineIndex === 1) {
        // End time
        currentJob.endTime = trimmedLine;
        currentJob.endMinutes = timeToMinutes(trimmedLine);
      } else if (jobLineIndex === 2) {
        // Profit
        currentJob.profit = parseInt(trimmedLine);
        
        // Validate job
        if (currentJob.startMinutes >= currentJob.endMinutes) {
          console.error(`Invalid job: start time must be before end time`);
        } else {
          jobs.push({ ...currentJob });
        }
        
        currentJob = {};
      }

      lineCount++;

      // Check if we've read all jobs
      if (jobs.length === numJobs) {
        rl.close();
      }
    }
  });

  rl.on('close', () => {
    if (jobs.length !== numJobs) {
      console.error('Incomplete input: expected', numJobs, 'jobs but got', jobs.length);
      return;
    }

    // Calculate total profit of all jobs
    const totalProfit = jobs.reduce((sum, job) => sum + job.profit, 0);

    // Calculate maximum profit John can earn
    const result = calculateMaxProfit(jobs);
    const maxProfit = result.maxProfit;
    const jobsSelected = result.selectedCount;

    // Calculate jobs and earnings left for others
    const jobsLeft = numJobs - jobsSelected;
    const earningsLeft = totalProfit - maxProfit;

    // Output result
    console.log('The number of tasks and earnings available for others');
    console.log('Task:', jobsLeft);
    console.log('Earnings:', earningsLeft);
  });
}

// Run the program
if (require.main === module) {
  main();
}

module.exports = { calculateMaxProfit, timeToMinutes };

