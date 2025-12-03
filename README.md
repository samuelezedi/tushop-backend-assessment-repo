# Backend Assessment - Node.js Solutions

This repository contains solutions to two algorithmic problems as part of the backend engineer assessment.

## Rules
- Only Math and I/O libraries are used (no external dependencies)
- Node.js implementation
- No hardcoded inputs
- Appropriate comments included

## Problem 1: Job Scheduling (Weighted Interval Scheduling)

### Description
A factory has a list of jobs to perform. Each job has a start time, end time, and profit value. John wants to select jobs to maximize his earnings. Find how many jobs and total earnings are left for other employees once John picks jobs of his choice.

**Note:** John can perform only one job at a time.

### Input Format
- First line: Number of jobs (n)
- Next 3n lines: For each job:
  - Start time (HHMM format, e.g., 0900)
  - End time (HHMM format, e.g., 2100)
  - Profit value

### Output Format
```
The number of tasks and earnings available for others
Task: <number_of_jobs_left>
Earnings: <earnings_left>
```

### How to Run

**Interactive Mode (stdin):**
```bash
node problem1.js
```

Then enter the input as prompted:
```
3
0900
1030
100
1000
1200
500
1100
1200
300
```

**Using Input File:**
```bash
node problem1.js < input1.txt
```

### Algorithm
- Uses Dynamic Programming with Binary Search optimization
- Time Complexity: O(n log n) where n is the number of jobs
- Space Complexity: O(n)

---

## Problem 2: Goodie Distribution

### Description
The HR team has N goodies with different prices. They need to distribute goodies among M employees (one per employee) such that the difference between the highest and lowest priced goodies selected is minimized.

### Input Format
Read from file `sample_input.txt`:
```
Number of employees: <M>
Goodies and Prices:
<Goodie Name 1>: <Price 1>
<Goodie Name 2>: <Price 2>
...
```

### Output Format
Written to file `sample_output.txt`:
```
The goodies selected for distribution are:
<Goodie Name 1>: <Price 1>
<Goodie Name 2>: <Price 2>
...
And the difference between the chosen goodie with highest price and the lowest price is <difference>
```

### How to Run
```bash
node problem2.js sample_input.txt sample_output.txt
```

### Algorithm
- Sort goodies by price
- Use sliding window approach to find consecutive goodies with minimum price difference
- Time Complexity: O(n log n) for sorting + O(n) for finding optimal window = O(n log n)
- Space Complexity: O(n)

---

## Test Cases

### Problem 1 Test Cases

**Test Case 1:**
```
Input:
3
0900
1030
100
1000
1200
500
1100
1200
300

Expected Output:
The number of tasks and earnings available for others
Task: 2
Earnings: 400
```

**Test Case 2:**
```
Input:
3
0900
1000
250
0945
1200
550
1130
1500
150

Expected Output:
The number of tasks and earnings available for others
Task: 2
Earnings: 400
```

**Test Case 3:**
```
Input:
3
0900
1030
100
1000
1200
100
1100
1200
100

Expected Output:
The number of tasks and earnings available for others
Task: 1
Earnings: 100
```

### Problem 2 Test Cases

See `sample_input.txt` for test input. The solution will generate `sample_output.txt` with the optimal distribution.

---

## Setup Instructions

1. Ensure Node.js is installed (v12 or higher recommended)
2. Clone this repository
3. Navigate to the backend-assessment directory
4. Run the problems as described above

## Notes

- All solutions use only built-in Node.js modules (readline, fs, path)
- No external dependencies required
- Code includes comprehensive comments explaining the algorithm and logic
- Input validation is included for robustness
