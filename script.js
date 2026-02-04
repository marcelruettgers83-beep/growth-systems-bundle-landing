// Growth Systems Bundle - Landing Page Scripts

document.addEventListener('DOMContentLoaded', function() {
    // Accordion functionality
    initAccordion();

    // Smooth scroll for anchor links
    initSmoothScroll();

    // Header scroll effect
    initHeaderScroll();
});

/**
 * Accordion - Skill Deep-Dive section
 */
function initAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');

        header.addEventListener('click', () => {
            // Check if this item is already active
            const isActive = item.classList.contains('active');

            // Close all items
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // If the clicked item wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                // Get header height for offset
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 0;

                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Header background on scroll
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');

    if (!header) return;

    function updateHeader() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.9)';
        }
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader(); // Initial call
}

/**
 * Stripe checkout integration placeholder
 * This will be replaced with actual Stripe integration
 */
const buyButton = document.getElementById('buy-button');

if (buyButton) {
    buyButton.addEventListener('click', function(e) {
        e.preventDefault();

        // Placeholder - will be replaced with Stripe checkout
        // For now, scroll to pricing section as fallback
        const pricingSection = document.getElementById('pricing');
        if (pricingSection) {
            alert('Stripe checkout will be integrated here. For now, contact support@growthsystemsbundle.com to purchase.');
        }
    });
}
