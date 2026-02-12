document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Optional: Add active class to navigation links on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav .nav-links li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - sectionHeight / 3) { // Adjusted offset
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // Highlight the home link when at the very top
    window.addEventListener('scroll', () => {
        const homeLink = document.querySelector('nav a[href="#home"]');
        if (window.scrollY < 100) { // If near the top of the page
            homeLink.classList.add('active');
        } else {
            homeLink.classList.remove('active');
        }
    });
    // Initial check for active link on page load
    window.dispatchEvent(new Event('scroll'));

    // Function to calculate age
    function calculateAge(birthDateString) {
        const birthDate = new Date(birthDateString);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }

    // Set the birth date
    const myBirthDate = "2005-06-16"; // YYYY-MM-DD format

    // Get the element to display age
    const ageElement = document.getElementById("age");

    // Calculate and display age if the element exists
    if (ageElement) {
        ageElement.textContent = calculateAge(myBirthDate);
    }
});
