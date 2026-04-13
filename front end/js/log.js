document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');

    const container = document.querySelector('.container');
    container.classList.add('show');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }
    
        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            console.log("Response Status:", response.status);
            
            // Parse response only once
            const data = await response.json();
            console.log("Response Data:", data);
            console.log('username', data.username)
            localStorage.setItem('username', data.username)

            if (data.success) {
                if (data.token) {
                    localStorage.setItem('token', data.token);
                }
                window.location.href = 'main.html?login=success';
            } else {
                alert(data.message || "Login failed. Please check your credentials.");
            }
    
        } catch (error) {
            console.error('Error during login:', error);
            alert("An error occurred during login: " + error.message);
        }
    });
});


