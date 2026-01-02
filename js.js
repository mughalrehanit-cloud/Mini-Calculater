document.getElementById("percentageForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let totalMarks = Number(document.getElementById("totalMarks").value);
    let obtainedMarks = Number(document.getElementById("obtainedMarks").value);

    let marksPercentage = (obtainedMarks / totalMarks) * 100;
    marksPercentage = marksPercentage.toFixed(2); 

    document.getElementById("percentage").innerText = marksPercentage + "%";

    let grade = "";

    if (marksPercentage >= 80) {
        grade = "A1 Grade";
    } 
    else if (marksPercentage >= 60) {
        grade = "A Grade";
    } 
    else if (marksPercentage >= 40) {
        grade = "B Grade";
    } 
    else {
        grade = "FAIL";
    }

    document.getElementById("grade").innerText = grade;
});
    