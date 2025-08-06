/* JavaScript */

// Error handling
window.onerror = function(message, source, lineno, colno, error) {
    console.error(`Error occurred: ${message} at ${source}:${lineno}:${colno}`);
    return true;
};

// Sample function for fetching questions
async function fetchQuestions() {
    try {
        const response = await fetch('/api/questions');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Failed to fetch questions:', error);
    }
}

// Sample function for user authentication
async function loginUser(username, password) {
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        if (!response.ok) {
            throw new Error(`Login failed! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('User logged in:', data);
    } catch (error) {
        console.error('Login error:', error);
    }
}