document.addEventListener('DOMContentLoaded', () => {
    loadCourses();
    const form = document.getElementById('addCourseForm');
    form.addEventListener('submit', addCourse);
});

function addCourse(e) {
    e.preventDefault();
    const title = document.getElementById('courseTitle').value.trim();
    const instructor = document.getElementById('courseInstructor').value.trim();
    const description = document.getElementById('courseDescription').value.trim();

    if (title && instructor && description) {
        const course = { title, instructor, description };
        const courses = JSON.parse(localStorage.getItem('courses')) || [];
        courses.push(course);
        localStorage.setItem('courses', JSON.stringify(courses));
        renderCourses(courses);
        document.getElementById('courseTitle').value = '';
        document.getElementById('courseInstructor').value = '';
        document.getElementById('courseDescription').value = '';
    }
}

function loadCourses() {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    renderCourses(courses);
}

function renderCourses(courses) {
    const courseList = document.getElementById('courses');
    courseList.innerHTML = '';

    courses.forEach((course, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <p><strong>Title:</strong> ${course.title}</p>
            <p><strong>Instructor:</strong> ${course.instructor}</p>
            <p><strong>Description:</strong> ${course.description}</p>
            <button onclick="editCourse(${index})">Edit</button>
            <button onclick="deleteCourse(${index})">Delete</button>
        `;
        courseList.appendChild(listItem);
    });
}

function editCourse(index) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const course = courses[index];

    document.getElementById('courseTitle').value = course.title;
    document.getElementById('courseInstructor').value = course.instructor;
    document.getElementById('courseDescription').value = course.description;

    courses.splice(index, 1);
    localStorage.setItem('courses', JSON.stringify(courses));
    renderCourses(courses);
}

function deleteCourse(index) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    courses.splice(index, 1);
    localStorage.setItem('courses', JSON.stringify(courses));
    renderCourses(courses);
}
