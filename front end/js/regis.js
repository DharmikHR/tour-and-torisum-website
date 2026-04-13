// document.addEventListener('DOMContentLoaded', () => {
//     const form = document.getElementById('registrationForm');
//     const container = document.querySelector('.container');
//     container.classList.add('show');
//     form.addEventListener('submit', async (event) => {
//         event.preventDefault(); // Prevent default form submission

//         const first_name = document.getElementById('first_name').value;
//         const middle_name = document.getElementById('middle_name').value;
//         const last_name = document.getElementById('last_name').value;
//         const gender = document.getElementById('gender').value;
//         const birth_date = document.getElementById('birth_date').value;
//         const address = document.getElementById('address').value;
//         const phone = document.getElementById('phone').value;
//         const email = document.getElementById('email').value;
//         const password = document.getElementById('password').value;
//         const confirm_password = document.getElementById('confirm_password').value;

//         if (password !== confirm_password) {
//             alert("Passwords do not match!");
//             return; // Stop form submission
//         }

//         try {
//             const response = await fetch('http://localhost:3000/register', { // Send data to the server
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify({ first_name, middle_name, last_name, gender, birth_date, address, phone, email, password })
//             });

           
        
//             const data = await response.json();

//             if (data.success) {
//                 alert('Registration successful!');
//                 form.reset(); // Clear the form
//                 // Redirect or update UI as needed
//                 location.href = "login.html";
//             } else {
//                 alert(data.message || 'Registration failed.'); // Display error message
//             }
//         } catch (error) {
//             console.error('Error:', error);
//             alert("not dobne");
//         }
//     });
// });


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const container = document.querySelector('.container');
    container.classList.add('show');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Get form values
        const first_name = document.getElementById('first_name').value.trim();
        const middle_name = document.getElementById('middle_name').value.trim();
        const last_name = document.getElementById('last_name').value.trim();
        const gender = document.getElementById('gender').value;
        const birth_date = document.getElementById('birth_date').value;
        const address = document.getElementById('address').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirm_password = document.getElementById('confirm_password').value;
        const birth_place = document.getElementById('birth_place').value.trim();
        const nickname = document.getElementById('nickname').value.trim();

        // Validation patterns
        const namePattern = /^[A-Za-z]+$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;

        // Input validations
        if (!namePattern.test(first_name)) {
            alert("First name should contain only letters.");
            return;
        }

        if (!namePattern.test(middle_name)) {
            alert("Middle name should contain only letters.");
            return;
        }

        if (!namePattern.test(last_name)) {
            alert("Last name should contain only letters.");
            return;
        }

        if (!gender) {
            alert("Please select a gender.");
            return;
        }

        if (!birth_date) {
            alert("Please enter your birth date.");
            return;
        }

        if (address.length < 5) {
            alert("Address is too short.");
            return;
        }

        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Invalid email format.");
            return;
        }

        if (!passwordPattern.test(password)) {
            alert("Password must be at least 8 characters long and include a letter, number, and special character.");
            return;
        }

        if (password !== confirm_password) {
            alert("Passwords do not match!");
            return;
        }

        if (!namePattern.test(birth_place)) {
            alert("Birth place should contain only letters.");
            return;
        }

        if (!namePattern.test(nickname)) {
            alert("Nickname should contain only letters.");
            return;
        }

        // Submit form
        try {
            const response = await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ first_name, middle_name, last_name, gender, birth_date, address, phone, email, password, birth_place, nickname })
            });

            const data = await response.json();

            if (data.success) {
                alert('Registration successful!');
                form.reset();
                location.href = "login.html";
            } else {
                alert(data.message || 'Registration failed.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert("Something went wrong. Please try again later.");
        }
    });
});
