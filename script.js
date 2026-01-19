
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });
    }

    // 2. Services Accordion Logic
    // This ensures plans are hidden by default and show only upon interaction
    const accordionItems = document.querySelectorAll('.service-item');

    accordionItems.forEach(item => {
        const trigger = item.querySelector('.accordion-trigger');
        
        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other accordion sections
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // If the current one wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                // Scroll slightly to the active item for better mobile UX
                setTimeout(() => {
                    item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 400);
            }
        });
    });

    // Optional: Auto-open first item after a short delay for better "First Impression"
    // Remove if you want everything closed by default.
    setTimeout(() => {
        if(accordionItems.length > 0) {
            accordionItems[0].classList.add('active');
        }
    }, 500);

    // 3. Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin ml-2"></i>';
            btn.disabled = true;

            // Simulate server-side processing delay
            setTimeout(() => {
                alert('Thank you! Your inquiry has been received at Pixora Now. We will contact you within 24 hours.');
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // 4. Parallax Hero Effect (Scroll listener for smooth translation)
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.4}px) scale(1.1)`;
        }
    });

    // 5. Smooth scroll offset adjustment for sticky header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
function testBackend() {
  fetch("http://localhost:5000/")
    .then(res => res.json())
    .then(data => {
      console.log("Backend Response:", data);
      alert(data.status);
    })
    .catch(err => {
      console.error("Error:", err);
      alert("Backend not reachable");
    });
}
