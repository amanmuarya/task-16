# Student Search Portal

A simple, interactive front-end web application built to search and display student records based on prefix string matching. 

##  Features

* **Real-time Prefix Search:** As you type in the search bar (e.g., "r" or "ra"), the application instantly filters and displays students whose names start with the exact characters provided using JavaScript's `startsWith()` method.
* **Sticky Header:** The top navigation bar and search input remain fixed at the top of the screen while the student data container scrolls smoothly underneath.
* **Dynamic DOM Manipulation:** Student cards are generated dynamically using vanilla JavaScript based on the search query.
* **Clean UI:** Simple and structured user interface designed with CSS Flexbox.

##  Technologies Used

* **HTML5:** For structuring the web page.
* **CSS3:** For styling, layout, and implementing the `position: sticky feature.
* **JavaScript (ES6):** For search logic, array filtering, and DOM manipulation.

##  Folder Structure

Ensure all three files are in the same root directory for the project to work properly:
`text
/student-search-portal
│
├── index.html     # Main HTML structure
├── style.css      # CSS styling and layout
└── script.js      # JavaScript logic and dummy data