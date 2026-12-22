// Error 1 (grade.html, Line 10): onsubmit="checkMark()" did not return false, causing form reload.
// Error 2 (grade.html, Line 18): <script src="grades.js"> pointed to a non-existent file (should be grade.js).
// Error 3 (grade.html, Line 19): onclick="showtable()" had wrong casing (should be showTable()).
// Error 4 (grade.js, Line 2-3): Missing '=' assignment operators when reading name and mark.
// Error 5 (grade.js, Line 4): `if (name = "")` used assignment instead of comparison and missed closing brace.
// Error 6 (grade.js, Line 7): `isNan` had wrong casing (should be isNaN).
// Error 7 (grade.js, Line 12): `mark  parseInt(mark);` missing '=' operator.
// Error 8 (grade.js, Line 13): `mark < 0 && mark > 100` is always false (should be ||).
// Error 9 (grade.js, Line 23): Missing closing parenthesis in `else if (mark >= 50`.
// Error 10 (grade.js, Line 26): Missing '=' in `grade "F";`.
// Error 11 (grade.js, Line 29): `getElementByID` wrong casing and missing '='; concatenation order broken.
// Error 12 (grade.js, Line 30): `style.colour` is invalid CSS property in JS (should be style.color).
// Error 13 (grade.js, Line 38): Loop started at `i = 1` instead of `0`, skipping grade A.
// Error 14 (grade.js, Line 38-41): `grades` and `ranges` were declared after the loop instead of before it.
// Error 15 (grade.js, Line 42): `innerHtml` wrong casing (should be innerHTML).

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markRaw = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: empty mark check
  if (markRaw === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  if (isNaN(markRaw)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = Number(markRaw);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  let color;

  if (mark >= 80) {
    grade = "A";
    color = "green";
  } else if (mark >= 65) {
    grade = "B";
    color = "green";
  } else if (mark >= 50) {
    grade = "C";
    color = "orange";
  } else {
    grade = "F";
    color = "red";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = color;

  // Extension: display date and time grade was checked
  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  return false;
}

// Extension: generate random whole mark between 0 and 100
function randomMark() {
  const rand = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = rand;
}

function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</tbody></table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}