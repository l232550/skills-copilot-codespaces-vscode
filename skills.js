// Create a function that accepts a student's name
// and returns a personalized welcome message.
function welcomeStudent(name) {
	return `Welcome, ${name}!`;
}

// Create a function that calculates the average
// of an array of student marks.
function calculateAverage(marks) {
    if (marks.length === 0) {
        return 0;
    }
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    return total / marks.length;
}
