// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Hide loading spinner after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            const loader = document.getElementById('pageLoader');
            loader.classList.add('hidden');
            // Start counter animations after loader hides
            animateCounters();
        }, 800);
    });
    
    // Dark Mode Toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'bi bi-sun';
        } else {
            themeIcon.className = 'bi bi-moon-stars';
        }
    }
    
    // Animated Counters
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
    
    // Newsletter Form with loading state
    const newsletterForm = document.getElementById('newsletterForm');
    const submitBtn = newsletterForm.querySelector('button[type="submit"]');
    const spinner = submitBtn.querySelector('.spinner-border');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const message = document.getElementById('formMessage');
        
        // Enhanced form validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValidEmail = emailRegex.test(email);
        
        if (!isValidEmail || email.length < 5) {
            message.textContent = 'Please enter a valid email address.';
            message.classList.remove('d-none');
            document.getElementById('email').classList.add('is-invalid');
            return;
        }
        
        // Clear validation state
        message.classList.add('d-none');
        document.getElementById('email').classList.remove('is-invalid');
        
        // Show loading state
        submitBtn.disabled = true;
        spinner.classList.remove('d-none');
        
        // Simulate API call
        setTimeout(function() {
            message.classList.add('d-none');
            submitBtn.disabled = false;
            spinner.classList.add('d-none');
            alert('Subscribed successfully!');
            newsletterForm.reset();
        }, 1000);
    });
    
    // Real-time email validation
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('input', function() {
        const message = document.getElementById('formMessage');
        if (this.classList.contains('is-invalid')) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(this.value) && this.value.length >= 5) {
                this.classList.remove('is-invalid');
                message.classList.add('d-none');
            }
        }
    });
    
    // Accordion: Only one membership open at a time
    const membershipHeaders = document.querySelectorAll('.card-header[data-bs-toggle="collapse"]');
    membershipHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const targetId = this.getAttribute('data-bs-target');
            const targetCollapse = document.querySelector(targetId);
            const isExpanded = targetCollapse.classList.contains('show');
            
            // Close all other memberships
            membershipHeaders.forEach(otherHeader => {
                const otherTargetId = otherHeader.getAttribute('data-bs-target');
                const otherCollapse = document.querySelector(otherTargetId);
                if (otherCollapse !== targetCollapse && otherCollapse.classList.contains('show')) {
                    otherCollapse.classList.remove('show');
                    otherHeader.setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current - Bootstrap will handle this, but we ensure clean state
            if (!isExpanded) {
                targetCollapse.classList.add('show');
            }
        });
    });
    
    // Add slide animation when collapse shows
    const collapseElements = document.querySelectorAll('.collapse');
    collapseElements.forEach(collapse => {
        collapse.addEventListener('shown.bs.collapse', function() {
            this.classList.add('show');
        });
        collapse.addEventListener('hidden.bs.collapse', function() {
            this.classList.remove('show');
        });
    });
    
    // Add animation to the Info modal
    const infoModal = document.getElementById('infoModal');
    infoModal.addEventListener('shown.bs.modal', function() {
        const modalDialog = this.querySelector('.modal-dialog');
        modalDialog.classList.add('animate__animated', 'animate__fadeIn');
    });
    
    // Add staggered animation to cards on hover
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Responsive: Handle touch events for mobile
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        statCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.zIndex = '10';
            });
            card.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.zIndex = '1';
                }, 300);
            });
        });
    }
    
    // Responsive: Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Reinitialize any resize-dependent functionality
            adjustLayoutForScreenSize();
        }, 250);
    });
    
    // Adjust layout based on screen size
    function adjustLayoutForScreenSize() {
        const width = window.innerWidth;
        const profileCard = document.querySelector('.profile-card');
        
        if (width <= 575) {
            // Extra small devices
            profileCard.style.padding = '0.75rem';
        } else {
            // Larger devices
            profileCard.style.padding = '1rem';
        }
    }
    
    // Initialize on load
    adjustLayoutForScreenSize();
    
    // Responsive: Handle orientation change on mobile
    window.addEventListener('orientationchange', function() {
        setTimeout(function() {
            adjustLayoutForScreenSize();
            // Trigger reflow for Bootstrap components
            window.dispatchEvent(new Event('resize'));
        }, 100);
    });
});
