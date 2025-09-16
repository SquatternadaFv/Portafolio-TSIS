// Navigation utilities
export function initNavigation() {
    // Mobile menu toggle
    initMobileMenu();
    
    // Active nav item highlighting
    initActiveNavigation();
    
    // Navbar background on scroll
    initNavbarScroll();
}

function initMobileMenu() {
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => {
            // Create mobile menu if it doesn't exist
            if (!mobileMenu) {
                createMobileMenu();
            } else {
                toggleMobileMenu();
            }
        });
    }
}

function createMobileMenu() {
    const nav = document.querySelector('nav');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu md:hidden bg-white shadow-lg absolute top-full left-0 w-full transform -translate-y-full opacity-0 transition-all duration-300';
    
    const menuItems = document.querySelectorAll('nav a[href^="#"]');
    const menuList = document.createElement('div');
    menuList.className = 'flex flex-col space-y-4 p-6';
    
    menuItems.forEach(item => {
        const menuItem = document.createElement('a');
        menuItem.href = item.href;
        menuItem.textContent = item.textContent;
        menuItem.className = 'text-gray-600 hover:text-purple-600 py-2 block';
        menuItem.addEventListener('click', () => {
            toggleMobileMenu();
        });
        menuList.appendChild(menuItem);
    });
    
    mobileMenu.appendChild(menuList);
    nav.appendChild(mobileMenu);
    
    // Show menu
    setTimeout(() => {
        mobileMenu.classList.remove('-translate-y-full', 'opacity-0');
        mobileMenu.classList.add('translate-y-0', 'opacity-100');
    }, 10);
}

function toggleMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu) {
        const isVisible = mobileMenu.classList.contains('translate-y-0');
        if (isVisible) {
            mobileMenu.classList.remove('translate-y-0', 'opacity-100');
            mobileMenu.classList.add('-translate-y-full', 'opacity-0');
            setTimeout(() => mobileMenu.remove(), 300);
        } else {
            mobileMenu.classList.remove('-translate-y-full', 'opacity-0');
            mobileMenu.classList.add('translate-y-0', 'opacity-100');
        }
    }
}

function initActiveNavigation() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('text-purple-600', 'font-semibold');
            link.classList.add('text-gray-600');
            
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.remove('text-gray-600');
                link.classList.add('text-purple-600', 'font-semibold');
            }
        });
    });
}

function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('bg-white/95', 'backdrop-blur-sm');
        } else {
            navbar.classList.remove('bg-white/95', 'backdrop-blur-sm');
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 500) {
            navbar.classList.add('-translate-y-full');
        } else {
            navbar.classList.remove('-translate-y-full');
        }
        
        lastScrollTop = scrollTop;
    });
}