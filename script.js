
function calculateResult() {

    // Get student details
    let name = document.getElementById("studentName").value;

    let mark1 = Number(document.getElementById("mark1").value);
    let mark2 = Number(document.getElementById("mark2").value);
    let mark3 = Number(document.getElementById("mark3").value);

    // Check input values
    if (name.trim() === "" ||
        document.getElementById("mark1").value === "" ||
        document.getElementById("mark2").value === "" ||
        document.getElementById("mark3").value === "" ||
        mark1 < 0 || mark1 > 100 ||
        mark2 < 0 || mark2 > 100 ||
        mark3 < 0 || mark3 > 100) {

        document.getElementById("result").innerHTML =
            "<p>Please enter a name and valid marks between 0 and 100.</p>";

        return;
    }

    // Calculate total and percentage
    let total = mark1 + mark2 + mark3;
    let percentage = total / 3;

    // Calculate grade
    let grade;

    if (percentage >= 75) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 40) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    // Scholarship eligibility
    let scholarship;

    if (percentage > 80 &&
        mark1 > 60 && mark2 > 60 && mark3 > 60) {

        scholarship = "Eligible for Scholarship";
    } else {
        scholarship = "Not Eligible for Scholarship";
    }

    // Display result
    document.getElementById("result").innerHTML = `
        <h2>Student Result</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Total Marks:</strong> ${total} / 300</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Grade:</strong> ${grade}</p>
        <p><strong>Scholarship:</strong> ${scholarship}</p>
    `;
}


// Display even numbers from 1 to 20 using a for loop
function showEvenNumbers() {

    let evenNumbers = [];
    let sum = 0;

    for (let i = 1; i <= 20; i++) {

        if (i % 2 === 0) {
            evenNumbers.push(i);
            sum = sum + i;
        }
    }

    document.getElementById("evenResult").innerHTML = `
        <p><strong>Even Numbers:</strong> ${evenNumbers.join(", ")}</p>
        <p><strong>Sum:</strong> ${sum}</p>
    `;
}
