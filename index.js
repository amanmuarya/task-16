// Dummy data for student 
const students = [
    { name: "aman  kushwaha ", marks: "88%", class: "10th", address: "Meerut, UP" },
    { name: "Rahul Sharma", marks: "75%", class: "12th", address: "Delhi" },
    { name: "Riya Singh", marks: "92.4%", class: "9th", address: "Noida" },
    { name: "Ankush Patel", marks: "65%", class: "11th", address: "Mumbai" },
    { name: "Sujan  Gupta", marks: "81%", class: "10th", address: "Lucknow" },
    { name: "Salmaan Ahmed", marks: "89.8%", class: "12th", address: "Pune" },

{ name: "Rajnish kumar ", marks: "65%", class: "11th", address: "Mumbai" },
    { name: "harsh nain ", marks: "71.2%", class: "10th", address: "bihar " },
    { name: "Shamir  Ahmed", marks: "88%", class: "12th", address: "Punjab " },
{ name: "Vishal kushwaha ", marks: "81.5%", class: "9th", address: "Aghra" },
    { name: "Sikhar tivitia ", marks: "69%", class: "12th", address: "Pune" }
];

// document represents the whole HTML page.
// getElementById = finds an element using its id.
const studentsContainer = document.getElementById('studentsContainer');
const searchInput = document.getElementById('searchInput');
// Finds the search button.
const searchBtn = document.getElementById('searchBtn');
const resultsHeading = document.getElementById('resultsHeading');

// Display students on the screen
function displayStudents(studentArray) {
    studentsContainer.innerHTML = '';
// Checks whether the array is empty.
    if (studentArray.length === 0) {
        // If no students are found, show a message.
 studentsContainer.innerHTML = '<p>No students match your search.</p>';
        // Without return, the code would continue running unnecessarily.
    return;
    }
    // here use forEach loop becouse.  It runs once for every student.
 studentArray.forEach(student => {
const div = document.createElement('div');
div.className = 'student-card';
div.innerHTML = `
<h3>${student.name}</h3>
 <p><strong>Marks:</strong> ${student.marks}</p>
<p><strong>Class:</strong> ${student.class}</p>
    <p><strong>Address:</strong> ${student.address}</p>
        `;
studentsContainer.appendChild(div);
    });
}

// Logic to filter students by prefix 

// This function will run whenever the user searches.
function searchStudents() {
    // Removes extra spaces from beginning and end.
 const query = searchInput.value.toLowerCase().trim();

 // .startsWith() checks if the name begins with the exact characters typed
 const filtered = students.filter(student =>
student.name.toLowerCase().startsWith(query)
    );

if (query !== '') {
        resultsHeading.innerHTML = `Showing results for "${query}"`;
 } else {
        resultsHeading.innerHTML = '';
    }
displayStudents(filtered);
}
// Trigger search when user clicks the search button
searchBtn.addEventListener('click', searchStudents);
// This triggers search in real-time as you type 
searchInput.addEventListener('input', searchStudents);
displayStudents(students);