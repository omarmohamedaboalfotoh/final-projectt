/**
 * Personal Portfolio - JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================================
       1. Theme Toggling (Dark / Light Mode)
       ========================================================================= */
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    const body = document.body;

    // Check localStorage for theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        // Default to dark mode as per UI design
        body.classList.add('dark-mode');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    });

    /* =========================================================================
       2. Mobile Menu Toggle
       ========================================================================= */
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('menu-open');
        const icon = mobileMenuBtn.querySelector('i');
        if (mainNav.classList.contains('menu-open')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('menu-open')) {
                mainNav.classList.remove('menu-open');
                mobileMenuBtn.querySelector('i').classList.replace('ph-x', 'ph-list');
            }
        });
    });

    /* =========================================================================
       3. Sticky Header & Active Link Updating
       ========================================================================= */
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');
    const currentPath = window.location.pathname;

    // Set initial active state based on page
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        // Match about.html or index.html
        if (currentPath.includes(href) && href !== 'index.html#home') {
            link.classList.add('active');
        } else if ((currentPath === '/' || currentPath.includes('index.html')) && href === 'index.html#home') {
            link.classList.add('active');
        }
    });

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update Active Link (Only on index.html)
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || !window.location.pathname.includes('.html')) {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            if (current) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').includes(current)) {
                        link.classList.add('active');
                    }
                });
            }
        }
    });

    /* =========================================================================
       4. Render Projects Dynamically
       ========================================================================= */
    const projectsData = [
        {
            title: 'Furni',
            desc: 'A modern interior design studio website featuring crafted material showcases, testimonials, and a clean, minimalist UI.',
            img: 'project1.png',
            tags: ['Interior Design', 'Modern UI', 'E-commerce'],
            liveLink: 'https://omarmohamedaboalfotoh.github.io/onsite5/',
            codeLink: '#'
        },
        {
            title: 'Food Lover Restaurant',
            desc: 'An inviting restaurant platform with over 25 years of experience, featuring a digital menu, special offers, and food gallery.',
            img: 'project2.png',
            tags: ['Restaurant', 'History', 'Egypt'],
            liveLink: 'https://omarmohamedaboalfotoh.github.io/restaurant/',
            codeLink: '#'
        },
        {
            title: 'Appexy',
            desc: 'A smart solution for busy people to manage activities, featuring pricing plans, smart features, and mobile integration.',
            img: 'project3.png',
            tags: ['Activity Tracker', 'SaaS', 'App Landing'],
            liveLink: 'https://omarmohamedaboalfotoh.github.io/nsite4/',
            codeLink: '#'
        }
    ];

    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        projectsData.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card fade-in';
            card.innerHTML = `
                <div class="project-img-wrapper">
                    <img src="${project.img}" alt="${project.title}" class="project-img">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.desc}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.liveLink}" class="link-live" target="_blank" rel="noopener">
                            <i class="ph ph-desktop"></i> Live Demo
                        </a>
                        <a href="${project.codeLink}" class="link-code" target="_blank" rel="noopener">
                            <i class="ph ph-code"></i> View Code
                        </a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(card);
        });
    }

    /* =========================================================================
       5. Scroll Fade-In Animations (Intersection Observer)
       ========================================================================= */
    const faders = document.querySelectorAll('.fade-in, .section-header');
    
    // Add initial classes for non-JS fade-ins
    document.querySelectorAll('.section-header').forEach(el => {
        el.classList.add('fade-in');
    });

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Animate hero elements immediately
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-actions');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.6s ease-out ${index * 0.15}s`;
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100);
    });

    /* =========================================================================
       6. Back to Top Button
       ========================================================================= */
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* =========================================================================
       7. Contact Form Validation
       ========================================================================= */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const msgInput = document.getElementById('message');
            
            // Validate Name
            if (nameInput.value.trim() === '') {
                setError(nameInput, 'Name is required');
                isValid = false;
            } else {
                setSuccess(nameInput);
            }
            
            // Validate Email
            if (emailInput.value.trim() === '') {
                setError(emailInput, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailInput.value.trim())) {
                setError(emailInput, 'Provide a valid email address');
                isValid = false;
            } else {
                setSuccess(emailInput);
            }
            
            // Validate Message
            if (msgInput.value.trim() === '') {
                setError(msgInput, 'Message is required');
                isValid = false;
            } else {
                setSuccess(msgInput);
            }
            
            // If valid, show success state
            if (isValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                
                // Simulate sending
                submitBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Sending...';
                submitBtn.style.opacity = '0.7';
                
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.opacity = '1';
                    
                    document.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('error');
                    });
                    
                    const successMsg = document.querySelector('.form-success-msg');
                    successMsg.classList.remove('hidden');
                    
                    setTimeout(() => {
                        successMsg.classList.add('hidden');
                    }, 5000);
                }, 1500);
            }
        });
    }
    
    function setError(input, message) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-msg');
        
        errorDisplay.innerText = message;
        formGroup.classList.add('error');
    }
    
    function setSuccess(input) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-msg');
        
        errorDisplay.innerText = '';
        formGroup.classList.remove('error');
    }
    
    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});
