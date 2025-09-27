let score = 0;

alert("🎯 Welcome to the Mini Quiz!");

// Q1
let q1 = prompt("Q1: What is 2 + 2?\n1. 3\n2. 4\n3. 5");
switch (q1) {
    case "2":
        alert("Correct!");
        score++;
        break;
    default:
        alert("Wrong!");
}

// Q2
let q2 = prompt("Q2: Capital of India?\n1. Delhi\n2. Mumbai\n3. Chennai");
switch (q2) {
    case "1":
        alert("Correct!");
        score++;
        break;
    default:
        alert("Wrong!");
}

// Q3
let q3 = prompt("Q3: JS stands for?\n1. JavaSource\n2. JavaScript\n3. JustScript");
switch (q3) {
    case "2":
        alert("Correct!");
        score++;
        break;
    default:
        alert("Wrong!");
}

// Final Score
alert("✅ Your Final Score: " + score + "/3");
