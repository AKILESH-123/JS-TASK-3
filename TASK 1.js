let pin = prompt("Enter your PIN:");
let balance = 1000; // Initial balance

if (pin === "1234") {
    let choice = confirm("Choose an action:\n1. Withdraw\n2. Deposit\n3. Check Balance\n\nClick OK for Withdraw, Cancel for Deposit/Balance");

    // If user clicks OK → Withdraw
    if (choice) {
        let amount = Number(prompt("Enter amount to withdraw:"));
        if (amount <= balance) {
            balance -= amount;
            alert("Withdrawal successful! New balance: " + balance);
        } else {
            alert("Insufficient balance!");
        }
    }else {
        let option = prompt("Enter 2 for Deposit OR 3 for Check Balance:");
        if (option === "2") {
            let amount = Number(prompt("Enter amount to deposit:"));
            balance += amount;
            alert("Deposit successful! New balance: " + balance);
        } else if (option === "3") {
            alert("Your current balance is: " + balance);
        } else {
            alert("Invalid option!");
        }
    }
} else {
    alert("Incorrect PIN!");
}
