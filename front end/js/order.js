window.onload = () => {
    const tourname = localStorage.getItem("tourname") || xyz;
    document.getElementById("tourname").innerText = tourname;
}



document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('orderfrom');
    const container = document.querySelector('.container');
    container.classList.add('show');
    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent default form submission

     
        let tourname = localStorage.getItem("tourname");
        try {
            // If it's an object, parse it
            const parsed = JSON.parse(tourname);
            if (typeof parsed === 'object' && parsed.title) {
                art_name = parsed.title;
            }
        } catch (err) {
            // art_name is already a string, no action needed
        }
        const name = document.getElementById('name').value;
        const tmember = document.getElementById('tmember').value;
        const pphone = document.getElementById('phone').value;
        const eemail = document.getElementById('email').value;

        try {
            const response = await fetch('http://localhost:3000/order', { // Send data to the server
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({name, tourname, tmember, pphone, eemail })
            });

           
        
            const data = await response.json();

            if (data.success) {
                alert('You order has been placed successfully, our expert will contact you in next 24 hours!');
                form.reset(); // Clear the form
                // Redirect or update UI as needed
                location.href = "main.html";
            } else {
                alert(data.message || 'Order failed.'); // Display error message
            }
        } catch (error) {
            console.error('Error:', error);
            alert("not done");
        }
    });
});






