
// 1. Store budgeting information
let monthlyBudget = 0;
let expense1 = 0;
let expense2 = 0;
let expense3 = 0;

// 2. Collect user input
monthlyBudget = Number(prompt("Enter your monthly budget:"));

expense1 = Number(prompt("Enter your first expense:"));
expense2 = Number(prompt("Enter your second expense:"));
expense3 = Number(prompt("Enter your third expense:"));

// 3. Function to calculate total expenses
function calculateTotalExpenses() {
    return expense1 + expense2 + expense3;
}

// 4. Function to calculate remaining balance
function calculateRemainingBalance(budget, expenses) {
    return budget - expenses;
}

// 5. Perform budget calculations
let totalExpenses = calculateTotalExpenses();

let remainingBalance = calculateRemainingBalance(
    monthlyBudget,
    totalExpenses
);

// 6. Display results in the browser console
console.log("===== SPENDWISE BUDGET REPORT =====");

console.log("Monthly Budget: KSh " + monthlyBudget);

console.log("First Expense: KSh " + expense1);

console.log("Second Expense: KSh " + expense2);

console.log("Third Expense: KSh " + expense3);

console.log("Total Expenses: KSh " + totalExpenses);

console.log("Remaining Balance: KSh " + remainingBalance);

console.log("==================================");
