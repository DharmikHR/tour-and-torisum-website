// Sticky Header on Scroll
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

    // Show username in profile dropdown
    const username = localStorage.getItem("username") || "User";
    document.getElementById("username").innerText = username;

    // Show Profile button if user is logged in
    if (username !== "User") {
        document.getElementById("profile-link").style.display = "inline-block";
        document.querySelector(".login-mobile").style.display = "none";
        document.getElementById("login-link").style.display = "none";
    }




    //  below is the code for profile of user

    const profileButton = document.querySelector('.profileBtn')

    const subMenu = document.querySelector('.profile-dropdown');
    subMenu.style.display = 'none'

    profileButton.addEventListener('click', function () {
        console.log('clickededde')
        if (subMenu.style.display === "none" || subMenu.style.display === "") {
            subMenu.style.display = "block";
        } else {
            subMenu.style.display = "none";
        }
    });




};

// // Toggle Profile Dropdown
// function toggleMenu(event) {
//     event.preventDefault();  // Stop href="#" from triggering
//     const subMenu = document.getElementById("subMenu");
//     subMenu.classList.toggle("show");
// }


// // Hide dropdown when clicking outside
// window.addEventListener('click', function (event) {
//     if (!event.target.matches('.profilebtn')) {
//         const dropdowns = document.getElementsByClassName("sub-menu");
//         for (let i = 0; i < dropdowns.length; i++) {
//             const openDropdown = dropdowns[i];
//             if (openDropdown.classList.contains('show')) {
//                 openDropdown.classList.remove('show');
//             }
//         }
//     }
// });



