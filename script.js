alert("1. Fitness System\n2. Monthly Budget Planner\n3. Mobile Data Usage System\n4. Password Manager");
let option = Number(prompt("Choose any option:"));

switch (option) {
    case 1: {
        let userAge = Number(prompt("Enter your age:"));
        let userWeight = Number(prompt("Enter your weight:"));

        let low = 0, high = 0;

        if (userAge < 5) {
            console.log("Age range not supported.");
            break;
        } else if (userAge <= 12) {
            low = 20; high = 40;
        } else if (userAge <= 19) {
            low = 45; high = 65;
        } else if (userAge <= 40) {
            low = 50; high = 80;
        } else {
            low = 55; high = 75;
        }

        if (userWeight < low) {
            console.log("You are underweight for your age. Consider a healthy diet.");
        } else if (userWeight > high) {
            console.log("You are overweight for your age. Consider regular exercise.");
        } else {
            console.log("You are fit for your age.");
        }
        break;
    }

    case 2: {
        let salary = Number(prompt("Enter your monthly income:"));

        if (salary < 10000) {
            console.log("Spend cautiously and save more!");
        } else if (salary < 30000) {
            console.log("Balanced budget!");
        } else {
            console.log("Your income is great! Consider investing in SIPs.");
        }
        break;
    }

    case 3: {
        let usage = Number(prompt("Enter total data used this month:"));

        if (usage < 5) {
            console.log("Low usage");
        } else if (usage < 15) {
            console.log("Normal usage");
        } else {
            console.log("You are a heavy data user. Upgrade your plan.");
        }
        break;
    }

    case 4: {
        const savedPass = "dev123";

        let currentPass = prompt("Enter old password:");
        let newPass = prompt("Enter new password:");
        let retypePass = prompt("Confirm new password:");

        if (currentPass === savedPass) {
            if (newPass === retypePass) {
                console.log("Password changed successfully.");
            } else {
                console.log("Passwords do not match.");
            }
        } else {
            console.log("Old password is incorrect.");
        }
        break;
    }

    default:
        console.log("Invalid choice!");
}
