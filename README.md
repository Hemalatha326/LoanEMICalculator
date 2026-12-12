# Loan EMI Calculator

A simple and user-friendly Loan EMI Calculator built using React and TypeScript. This application helps users calculate their monthly EMI, total interest payable, and total payment amount for a loan.

## Features
- Calculate Monthly EMI
- Calculate Total Interest Payable
- Calculate Total Payment Amount
- Input Validation
- Handles Zero Interest Rate Scenarios
- Responsive and Simple UI

## Technologies Used
- React
- TypeScript
- CSS

## EMI Formula
EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:

- P = Loan Amount
- R = Monthly Interest Rate
- N = Loan Tenure in Months

## How to Run the Project

### Install Dependencies
npm install

### Start the Application
npm start

## Test Cases

### Test Case 1

**Input:**

Loan Amount: 100000  
Interest Rate: 10%  
Tenure: 12 Months

**Output:**

Monthly EMI: ₹8791.59  
Total Interest: ₹5499.06  
Total Payment: ₹105499.06

### Test Case 2

**Input:**

Loan Amount: 120000  
Interest Rate: 0%  
Tenure: 12 Months

**Output:**

Monthly EMI: ₹10000  
Total Interest: ₹0  
Total Payment: ₹120000

## Repository

GitHub: [https://github.com/Hemalatha326/LoanEMICalculator](https://github.com/Hemalatha326/LoanEMICalculator)

## Author

Hemalatha
