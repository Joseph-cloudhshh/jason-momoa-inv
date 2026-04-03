export const initMobileMenu = () => {
    const header = document.querySelector('header');
    const menuToggle = document.getElementById('menu-toggle-btn');
    const navLinks = document.querySelectorAll('#main-nav a');

    if (!menuToggle) return;

    menuToggle.addEventListener('click', () => {
        header.classList.toggle('menu-open');
        
        // Prevent background scrolling when menu is open
        if (header.classList.contains('menu-open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            header.classList.remove('menu-open');
            document.body.style.overflow = '';
        });
    });

    // Close menu if clicking outside
    document.addEventListener('click', (e) => {
        if (header.classList.contains('menu-open') && 
            !header.contains(e.target)) {
            header.classList.remove('menu-open');
            document.body.style.overflow = '';
        }
    });
};