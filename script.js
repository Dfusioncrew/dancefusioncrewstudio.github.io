// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Animate hamburger to X
            const bars = document.querySelectorAll('.bar');
            bars.forEach(bar => bar.classList.toggle('active'));
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            // Toggle current answer
            answer.classList.toggle('active');
            
            // Rotate icon
            if (answer.classList.contains('active')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
            
            // Close other answers
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    const otherAnswer = otherQuestion.nextElementSibling;
                    const otherIcon = otherQuestion.querySelector('i');
                    otherAnswer.classList.remove('active');
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            });
        });
    });
    
    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const serviceValue = document.getElementById('service').value;
            
            // Simple validation
            if (!name || !email || !message) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            // Simulate form submission (in a real site, this would be an AJAX request)
            showFormMessage('Thank you for your message! We will get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Check if URL has service parameter and pre-select it
            const urlParams = new URLSearchParams(window.location.search);
            const packageParam = urlParams.get('package');
            if (packageParam && document.getElementById('service')) {
                document.getElementById('service').value = packageParam;
            }
            
            const serviceParam = urlParams.get('service');
            if (serviceParam && document.getElementById('service')) {
                document.getElementById('service').value = serviceParam;
            }
        });
    }
    
    // Service selection from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get('package');
    const serviceParam = urlParams.get('service');
    
    if (packageParam && document.getElementById('service')) {
        document.getElementById('service').value = packageParam;
    }
    
    if (serviceParam && document.getElementById('service')) {
        document.getElementById('service').value = serviceParam;
    }
    
    // Form message display function
    function showFormMessage(message, type) {
        const formMessage = document.getElementById('formMessage');
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        
        // Hide message after 5 seconds
        setTimeout(function() {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Service Navigation
    const serviceNavLinks = document.querySelectorAll('.service-nav-link');
    if (serviceNavLinks.length > 0) {
        serviceNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links
                serviceNavLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Get target section
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Scroll to section
                    window.scrollTo({
                        top: targetSection.offsetTop - 150,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Update active nav link on scroll
        window.addEventListener('scroll', function() {
            const sections = document.querySelectorAll('section[id]');
            let scrollPos = window.scrollY + 200;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    serviceNavLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
    }
    
    // Highlight service based on URL parameter
    if (serviceParam) {
        // Scroll to the specific service after page loads
        setTimeout(function() {
            const serviceElement = document.getElementById(serviceParam);
            if (serviceElement) {
                window.scrollTo({
                    top: serviceElement.offsetTop - 150,
                    behavior: 'smooth'
                });
                
                // Highlight the service
                serviceElement.style.boxShadow = '0 0 0 3px rgba(255, 77, 148, 0.3)';
                setTimeout(function() {
                    serviceElement.style.boxShadow = '';
                }, 3000);
            }
        }, 500);
    }
    
    // Add animation to stats on scroll
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const stats = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stats.forEach(stat => {
                        const value = parseInt(stat.textContent.replace('+', '').replace('M', '000000').replace('K', '000'));
                        animateValue(stat, 0, value, 1500);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
    
    // Animate numbers function
    function animateValue(element, start, end, duration) {
        if (start === end) return;
        
        const range = end - start;
        const increment = end > start ? 1 : -1;
        const stepTime = Math.abs(Math.floor(duration / range));
        let current = start;
        const timer = setInterval(function() {
            current += increment;
            const originalText = element.textContent;
            const hasPlus = originalText.includes('+');
            const hasM = originalText.includes('M');
            const hasK = originalText.includes('K');
            
            element.textContent = current;
            
            if (current === end) {
                clearInterval(timer);
                // Add the original suffix back
                if (hasPlus) element.textContent = current + '+';
                if (hasM) element.textContent = (current/1000000) + 'M+';
                if (hasK) element.textContent = (current/1000) + 'K+';
            }
        }, stepTime);
    }
    
    // Add hover effect to service cards
    const serviceCards = document.querySelectorAll('.service-card, .package-card, .service-detail-card, .gallery-item, .work-item');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});