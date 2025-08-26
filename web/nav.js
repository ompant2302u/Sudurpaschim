
document.addEventListener('DOMContentLoaded', () => {
    // Navigation HTML with Tailwind CSS, fixed position, and fade-in animation
    const navHTML = `
        <nav class="bg-gray-800 text-white py-2 fixed top-0 w-full z-50 shadow-md animate-fadeInDown">
            <div class="container mx-auto px-6 flex justify-between items-center">
                <a href="index.html" class="nav-link text-xl font-bold">Festivals of Nepal</a>
                <div class="hamburger md:hidden flex flex-col cursor-pointer" id="hamburger">
                    <span class="bar w-6 h-0.5 bg-white mb-1.5"></span>
                    <span class="bar w-6 h-0.5 bg-white mb-1.5"></span>
                    <span class="bar w-6 h-0.5 bg-white"></span>
                </div>
                <ul class="nav-menu hidden md:flex md:items-center md:space-x-6" id="nav-menu">
                    <li><a href="index.html" class="nav-link hover:text-yellow-400">Home</a></li>
                    <li class="relative">
                        <a href="#" class="nav-link hover:text-yellow-400 dropdown-toggle">Festivals</a>
                        <ul class="dropdown-menu absolute hidden bg-gray-800 text-white mt-2 rounded shadow-lg">
                            <li><a href="Dashain.html" class="nav-link block px-4 py-2 hover:bg-gray-700">Dashain</a></li>
                            <li><a href="Tihar.html" class="nav-link block px-4 py-2 hover:bg-gray-700">Tihar</a></li>
                            <li><a href="Chhath.html" class="nav-link block px-4 py-2 hover:bg-gray-700">Chhath</a></li>
                        </ul>
                    </li>
                    <li><a href="gallery.html" class="nav-link hover:text-yellow-400">Gallery</a></li>
                    <li><a href="contact.html" class="nav-link hover:text-yellow-400">Contact</a></li>
                </ul>
            </div>
        </nav>
    `;

    // Inject navigation
    document.getElementById('navbar').innerHTML = navHTML;

    // Set active class
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('text-yellow-400', 'font-bold', 'border-b-2', 'border-yellow-400');
        }
    });

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('hidden');
        navMenu.classList.toggle('flex');
        navMenu.classList.toggle('flex-col');
        navMenu.classList.toggle('absolute');
        navMenu.classList.toggle('top-10');
        navMenu.classList.toggle('left-0');
        navMenu.classList.toggle('w-full');
        navMenu.classList.toggle('bg-gray-800');
        navMenu.classList.toggle('p-4');
    });

    // Close menu on link click (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('flex')) {
                hamburger.classList.remove('active');
                navMenu.classList.add('hidden');
                navMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-10', 'left-0', 'w-full', 'bg-gray-800', 'p-4');
            }
        });
    });

    // Dropdown toggle
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    dropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownMenu.classList.toggle('hidden');
        dropdownMenu.classList.toggle('show');
    });
});