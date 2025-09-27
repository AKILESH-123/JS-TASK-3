// Step 1: Get Monthly Income
let income = Number(prompt("Enter your Monthly Income:"));

// Step 2: Get Expenses
let rent = Number(prompt("Enter your Rent expense:"));
let groceries = Number(prompt("Enter your Groceries expense:"));
let transport = Number(prompt("Enter your Transport expense:"));

// Step 3: Calculate Total Expenses
let totalExpenses = rent + groceries + transport;

// Step 4: Calculate Remaining Balance & Percentage
let remaining = income - totalExpenses;
let percentSpent = ((totalExpenses / income) * 100).toFixed(2);

// Step 5: Check Budget Status (If-Else)
let message = "";
if (totalExpenses > income) {
    message = "⚠️ You are overspending!";
} else {
    message = "✅ You are within budget.";
}

// Step 6: Show Results
alert(
    "💰 Monthly Budget Report\n" +
    "--------------------------\n" +
    "Total Expenses: " + totalExpenses + "\n" +
    "Remaining Balance: " + remaining + "\n" +
    "Percentage Spent: " + percentSpent + "%\n" +
    "Message: " + message
);
