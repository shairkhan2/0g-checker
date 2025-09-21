// Ultra-Modern Animations with Anime.js

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all animations
    initializeAnimations();
    initializeInteractiveElements();
    initializeParticleSystem();
    updateNavStats();
    
    function initializeAnimations() {
        // Hero section staggered animation
        anime.timeline()
            .add({
                targets: '.hero-icon',
                scale: [0, 1],
                rotate: ['-180deg', '0deg'],
                duration: 1200,
                easing: 'easeOutElastic(1, .8)',
                delay: 300
            })
            .add({
                targets: '.title-part',
                translateY: [50, 0],
                opacity: [0, 1],
                duration: 800,
                delay: anime.stagger(200),
                easing: 'easeOutExpo'
            }, '-=600')
            .add({
                targets: '.hero-subtitle',
                translateY: [30, 0],
                opacity: [0, 1],
                duration: 600,
                easing: 'easeOutQuart'
            }, '-=400');

        // Calculator form animation
        anime({
            targets: '.calculator-form',
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 1000,
            easing: 'easeOutBack',
            delay: 800
        });

        // Input groups staggered animation
        anime({
            targets: '.input-group',
            translateX: [-100, 0],
            opacity: [0, 1],
            duration: 800,
            delay: anime.stagger(200, {start: 1000}),
            easing: 'easeOutExpo'
        });

        // Calculate button animation
        anime({
            targets: '.calculate-btn',
            scale: [0.9, 1],
            opacity: [0, 1],
            duration: 600,
            delay: 1400,
            easing: 'easeOutBack'
        });

        // Table section animation
        anime({
            targets: '.section-header > *',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 800,
            delay: anime.stagger(150, {start: 1600}),
            easing: 'easeOutQuart'
        });

        // Controls section animation
        anime({
            targets: '.controls-section > *',
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 600,
            delay: anime.stagger(100, {start: 1800}),
            easing: 'easeOutBack'
        });

        // Table wrapper animation
        anime({
            targets: '.table-wrapper',
            translateY: [100, 0],
            opacity: [0, 1],
            duration: 1000,
            delay: 2000,
            easing: 'easeOutExpo'
        });
    }

    function initializeInteractiveElements() {
        // Enhanced button interactions
        const calculateBtn = document.querySelector('.calculate-btn');
        if (calculateBtn) {
            calculateBtn.addEventListener('mouseenter', () => {
                anime({
                    targets: calculateBtn,
                    scale: 1.05,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });

            calculateBtn.addEventListener('mouseleave', () => {
                anime({
                    targets: calculateBtn,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });

            calculateBtn.addEventListener('click', (e) => {
                // Ripple effect
                const ripple = calculateBtn.querySelector('.btn-ripple');
                anime({
                    targets: ripple,
                    scale: [0, 1],
                    opacity: [0.8, 0],
                    duration: 600,
                    easing: 'easeOutExpo'
                });

                // Button press animation
                anime({
                    targets: calculateBtn,
                    scale: [1, 0.95, 1],
                    duration: 200,
                    easing: 'easeInOutQuart'
                });

                // Show loading state
                showLoadingAnimation();
            });
        }

        // Filter button animations
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Animate the active button
                anime({
                    targets: btn,
                    scale: [0.95, 1],
                    duration: 200,
                    easing: 'easeOutBack'
                });
            });
        });

        // Table row hover animations
        document.addEventListener('mouseenter', (e) => {
            if (e.target.closest('tbody tr')) {
                const row = e.target.closest('tbody tr');
                anime({
                    targets: row.querySelectorAll('td'),
                    scale: [1, 1.02],
                    duration: 200,
                    delay: anime.stagger(50),
                    easing: 'easeOutQuart'
                });
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.closest('tbody tr')) {
                const row = e.target.closest('tbody tr');
                anime({
                    targets: row.querySelectorAll('td'),
                    scale: [1.02, 1],
                    duration: 200,
                    delay: anime.stagger(50),
                    easing: 'easeOutQuart'
                });
            }
        }, true);

        // Input focus animations
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('focus', (e) => {
                const wrapper = e.target.closest('.input-wrapper') || e.target.closest('.search-wrapper');
                if (wrapper) {
                    anime({
                        targets: wrapper,
                        scale: [1, 1.02],
                        duration: 300,
                        easing: 'easeOutQuart'
                    });
                }
            });

            input.addEventListener('blur', (e) => {
                const wrapper = e.target.closest('.input-wrapper') || e.target.closest('.search-wrapper');
                if (wrapper) {
                    anime({
                        targets: wrapper,
                        scale: [1.02, 1],
                        duration: 300,
                        easing: 'easeOutQuart'
                    });
                }
            });
        });
    }

    function initializeParticleSystem() {
        // Animate floating particles
        const particles = document.querySelectorAll('.particle');
        
        particles.forEach((particle, index) => {
            // Random initial position
            anime.set(particle, {
                translateX: anime.random(-100, 100),
                translateY: anime.random(-100, 100),
                scale: anime.random(0.5, 1.5)
            });

            // Continuous floating animation
            const floatAnimation = () => {
                anime({
                    targets: particle,
                    translateX: anime.random(-200, 200),
                    translateY: anime.random(-200, 200),
                    scale: anime.random(0.3, 1.8),
                    opacity: [0.3, 0.8, 0.3],
                    duration: anime.random(8000, 15000),
                    easing: 'easeInOutSine',
                    complete: floatAnimation
                });
            };

            // Start with delay
            setTimeout(floatAnimation, index * 1000);
        });

        // Mouse interaction with particles
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            particles.forEach(particle => {
                const rect = particle.getBoundingClientRect();
                const particleX = rect.left + rect.width / 2;
                const particleY = rect.top + rect.height / 2;
                
                const distance = Math.sqrt(
                    Math.pow(mouseX - particleX, 2) + Math.pow(mouseY - particleY, 2)
                );

                if (distance < 150) {
                    const force = (150 - distance) / 150;
                    const deltaX = (particleX - mouseX) * force * 0.5;
                    const deltaY = (particleY - mouseY) * force * 0.5;

                    anime({
                        targets: particle,
                        translateX: `+=${deltaX}`,
                        translateY: `+=${deltaY}`,
                        scale: 1 + force * 0.5,
                        duration: 300,
                        easing: 'easeOutQuart'
                    });
                }
            });
        });
    }

    function showLoadingAnimation() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('show');

            // Animate spinner rings
            anime({
                targets: '.spinner-ring',
                rotate: '1turn',
                duration: 2000,
                easing: 'linear',
                loop: true
            });

            // Hide after calculation (simulate processing time)
            setTimeout(() => {
                hideLoadingAnimation();
            }, 2000);
        }
    }

    function hideLoadingAnimation() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            anime({
                targets: overlay,
                opacity: [1, 0],
                duration: 500,
                easing: 'easeOutQuart',
                complete: () => {
                    overlay.classList.remove('show');
                }
            });
        }
    }

    function updateNavStats() {
        // Simulate loading stats with animation
        const totalMinersEl = document.getElementById('totalMiners');
        const totalRewardsEl = document.getElementById('totalRewards');

        if (totalMinersEl && totalRewardsEl) {
            // Animate counting up
            anime({
                targets: { value: 0 },
                value: 1247,
                duration: 2000,
                delay: 1000,
                easing: 'easeOutQuart',
                update: function(anim) {
                    totalMinersEl.textContent = Math.round(anim.animations[0].currentValue).toLocaleString();
                }
            });

            anime({
                targets: { value: 0 },
                value: 2500000,
                duration: 2500,
                delay: 1200,
                easing: 'easeOutQuart',
                update: function(anim) {
                    totalRewardsEl.textContent = Math.round(anim.animations[0].currentValue).toLocaleString() + ' OG';
                }
            });
        }
    }

    // Results animation function (to be called when showing results)
    window.animateResults = function(element, type) {
        element.classList.add('show');
        
        anime({
            targets: element,
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 600,
            easing: 'easeOutBack'
        });

        // Add some confetti effect for success
        if (type === 'success') {
            createConfetti();
        }
    };

    function createConfetti() {
        const colors = ['#667eea', '#764ba2', '#ff758c', '#ff7eb3'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.zIndex = '10000';
            confetti.style.borderRadius = '50%';
            document.body.appendChild(confetti);

            anime({
                targets: confetti,
                translateY: window.innerHeight + 100,
                translateX: anime.random(-200, 200),
                rotate: anime.random(0, 360),
                scale: [1, 0],
                opacity: [1, 0],
                duration: anime.random(2000, 4000),
                easing: 'easeInQuart',
                complete: () => {
                    document.body.removeChild(confetti);
                }
            });
        }
    }

    // Page transition animation for pagination
    window.animateTableUpdate = function() {
        const tbody = document.getElementById('minerTableBody');
        if (tbody) {
            anime({
                targets: tbody.querySelectorAll('tr'),
                translateX: [-50, 0],
                opacity: [0, 1],
                duration: 600,
                delay: anime.stagger(50),
                easing: 'easeOutExpo'
            });
        }
    };

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                
                if (target.classList.contains('table-container')) {
                    anime({
                        targets: target.querySelectorAll('.data-table tbody tr'),
                        translateY: [50, 0],
                        opacity: [0, 1],
                        duration: 600,
                        delay: anime.stagger(100),
                        easing: 'easeOutQuart'
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.table-container').forEach(el => {
        observer.observe(el);
    });

});
