function calculateMarks() {
    const studentName = document.getElementById("studentName").value.trim();

    const data_structure = Number(document.getElementById("DATA STRUCTURE").value);
    const full_stack = Number(document.getElementById("FULL STACK").value);
    const adbms= Number(document.getElementById("ADBMS").value);
    const java = Number(document.getElementById("JAVA").value);
   

    const result = document.getElementById("result");

    // Check student name
    if (studentName === "") {
        alert("Please enter student name.");
        return;
    }

    // Check marks
    const marks = [data_structure,full_stack,java,adbms];

    if (marks.some(mark => mark < 0 || mark > 100)) {
        alert("Marks must be between 0 and 100.");
        return;
    }

    // Calculate total
    const total = data_structure+full_stack+java+adbms;

    // Calculate percentage
    const percentage = total / 4;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Pass / Fail
    const status = marks.every(mark => mark >= 35);

    // Display result
    result.style.display = "block";

    result.innerHTML = `
        <h2>Student Result</h2>

        <p><strong>Name:</strong> ${studentName}</p>

        <p><strong>DATA STRUCRE:</strong> ${data_structure}</p>
        <p><strong>FULL STACK:</strong> ${full_stack}</p>
        <p><strong>ADBMS:</strong> ${adbms}</p>
        <p><strong>JAVA:</strong> ${java}</p>
        

        <hr>

        <p><strong>Total Marks:</strong> ${total} / 400</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Grade:</strong> ${grade}</p>

        <p class="${status ? "pass" : "fail"}">
            <strong>Status:</strong> ${status ? "PASS" : "FAIL"}
        </p>
    `;
}
