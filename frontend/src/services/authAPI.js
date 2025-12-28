// A service to handle authentication-related API calls.

const API_BASE_URL = 'http://localhost:3000'; // Assuming the backend is running on port 3000

const login = async (email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ user: { email, password } }),
        });

        const data = await response.json();

        if (response.ok) {
            // Assuming the backend returns a token on successful login
            return { success: true, token: data.token, user: data.user };
        } else {
            return { success: false, message: data.message || 'Login failed' };
        }
    } catch (error) {
        console.error('Error during login API call:', error);
        return { success: false, message: 'Network error or server unavailable' };
    }
};

export { login };
