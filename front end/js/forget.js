document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('forgetform');

    const container = document.querySelector('.container');
    container.classList.add('show');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        
        const email = document.getElementById('email').value;
        const birth_place = document.getElementById('birth_place').value;
        const nickname = document.getElementById('nickname').value;
        const cpassword = document.getElementById('cpassword').value;

        if (!birth_place || !nickname || !email || !cpassword) {
            alert("Please enter both email and password.");
            return;
        }
    
        const namePattern = /^[A-Za-z]+$/;

        if (!namePattern.test(birth_place)) {
            alert("Birth place should contain only letters.");
            return;
        }

        if (!namePattern.test(nickname)) {
            alert("Nickname should contain only letters.");
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/forget', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ birth_place, nickname , email, cpassword})
            });

            console.log("Response Status:", response.status);
            
            // Parse response only once
            const data = await response.json();
            console.log("Response Data:", data);

            if (data.success) {
                if (data.token) {
                    localStorage.setItem('token', data.token);
                }
                window.location.href = 'login.html';
                alert("password changed successfully")
            } else {
                alert(data.message || "Login failed. Please check your credentials.");
            }
    
        } catch (error) {
            console.error('Error during login:', error);
            alert("An error occurred during login: " + error.message);
        }
    });
});






// app.post('/login', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(401).json({ success: false, message: 'Invalid email or password' });
//         }

//         const isMatch = await bcrypt.compare(password, user.password); // Compare password hashes
//         if (!isMatch) {
//             return res.status(401).json({ success: false, message: 'Invalid email or password' });
//         }
//         // If login is successful, you might want to create a JWT token here
//         res.json({ success: true, message: "Login successful" }); // Successful Login
//     } catch (error) {
//         console.error("Login error:", error);
//         res.status(500).json({ success: false, message: 'An error occurred during login' });
//     }
// });