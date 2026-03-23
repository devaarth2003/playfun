document.addEventListener('DOMContentLoaded', () => {
    // Mobile Sidebar Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });

    // Handle Resize to clean up sidebar state
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
        }
    });

    // Tab Switching Logic (Visual effect for prototype)
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Remove active from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');

            // In a real app, this would filter/load different games
            // For now, let's just add a small animation effect to the games grid
            const grid = document.querySelector('.games-section .games-grid');
            grid.style.opacity = '0.5';
            setTimeout(() => {
                grid.style.opacity = '1';
                grid.style.transition = 'opacity 0.3s ease';
            }, 100);
        });
    });

    // Sidebar Navigation Interactions
    const navItems = document.querySelectorAll('.side-nav li');
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();

            // Only toggle active if it's not the categories (which might load a new page)
            const parentUl = this.parentElement;
            const siblings = parentUl.querySelectorAll('li');
            siblings.forEach(sib => sib.classList.remove('active'));

            this.classList.add('active');
        });
    });
});
