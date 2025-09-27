// Step 1: Get Distance
let distance = Number(prompt("Enter the travel distance in km:"));

// Step 2: Get Transport Type
let transport = prompt("Enter transport type (Bus, Train, Taxi):");

// Step 3: Select fare per km using switch
let farePerKm;
switch (transport.toLowerCase()) {
    case "bus":
        farePerKm = 3;
        break;
    case "train":
        farePerKm = 5;
        break;
    case "taxi":
        farePerKm = 10;
        break;
    default:
        farePerKm = 0;
        alert("Invalid transport type!");
}

// Step 4: Calculate Total Fare
let totalFare = distance * farePerKm;

// Step 5: Show Result
if (farePerKm > 0) {
    alert("🚗 Travel Summary\n" +
          "Distance: " + distance + " km\n" +
          "Transport: " + transport + "\n" +
          "Fare per km: " + farePerKm + "\n" +
          "Total Fare: " + totalFare);
}
