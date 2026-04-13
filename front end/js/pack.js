window.onscroll = () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 0) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
};

window.onload = () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 0) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('askform');
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const question = document.getElementById('question').value.trim();

        if (!question) {
            alert("Please type a question.");
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/question', {
                method: 'Post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ question })
            });

            const data = await response.json();
            if (data.success) {
                alert('Question asked Successfully!!');
                event.target.reset(); // Clear the form
                // Redirect or update UI as needed
                location.href = "pack.html";
            } else {
                alert(data.message || 'Failed to ask the question'); // Display error message
            }

        }

        catch(error){
            console.error('Error:', error);
            alert("not done");
        }
    });

});