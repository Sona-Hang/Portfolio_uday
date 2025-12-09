// Function to check if element is in viewport
function isInViewport(element, offset = 0.8) {
  if (!element) return false;
  
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  
  // Calculate the visible height of the element
  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
  const visibleWidth = Math.min(rect.right, windowWidth) - Math.max(rect.left, 0);
  
  // Element is considered in viewport if any part of it is visible
  const isInView = (
    visibleHeight > 0 &&
    visibleWidth > 0 &&
    rect.top <= windowHeight * offset &&
    rect.bottom >= 0
  );
  
  return isInView;
}

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    mirror: false
  });

  // Add smooth scroll to all links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Parallax effect for hero section
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrollPosition = window.pageYOffset;
      hero.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
    });
  }

  // Hover effect for project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
      this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    });
  });

  // Text typing animation for hero heading
  const heroHeading = document.querySelector('.hero h1');
  if (heroHeading) {
    const text = heroHeading.textContent;
    heroHeading.textContent = '';
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        heroHeading.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    }
    
    // Start typing animation after a short delay
    setTimeout(typeWriter, 1000);
  }

  // Function to handle scroll animations
  function handleScrollAnimations() {
    const animatedElements = document.querySelectorAll(
      'section, .project-card, .skills-category, .service-card, .goal-card, .project-thumb-container, .contact-method, .skills-list, .projects-grid, .future-goals-content, .section-title'
    );

    animatedElements.forEach(element => {
      if (!element) return;
      
      const isVisible = isInViewport(element, 0.8);
      if (isVisible) {
        element.classList.add('visible');
        element.style.visibility = 'visible';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Special handling for sections
        if (element.tagName === 'SECTION') {
          const children = element.querySelectorAll('*:not(.section-title)');
          children.forEach(child => {
            child.style.visibility = 'visible';
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          });
        }
      }
    });
  }

  // Initialize elements with proper styles
  function initializeElements() {
    console.log('Initializing elements...');
    // Set initial styles for all animated elements
    const elements = [
      ...document.querySelectorAll('section'),
      ...document.querySelectorAll('.project-card'),
      ...document.querySelectorAll('.skills-category'),
      ...document.querySelectorAll('.service-card'),
      ...document.querySelectorAll('.goal-card'),
      ...document.querySelectorAll('.project-thumb-container'),
      ...document.querySelectorAll('.contact-method'),
      ...document.querySelectorAll('.section-title'),
      ...document.querySelectorAll('.skills-list'),
      ...document.querySelectorAll('.projects-grid'),
      ...document.querySelectorAll('.future-goals-content')
    ];

    console.log(`Found ${elements.length} elements to animate`);

    elements.forEach((element, index) => {
      // Skip if already initialized
      if (element.dataset.initialized) return;
      
      // Add staggered delay based on element type
      const typeDelays = {
        'section': 0,
        'section-title': 50,
        'skills-list': 100,
        'skills-category': 150,
        'projects-grid': 100,
        'project-card': 200,
        'future-goals': 100,
        'service-card': 100,
        'goal-card': 200,
        'project-thumb-container': 250,
        'contact-method': 300
      };
      
      // Find the matching type for this element
      let delay = 100;
      for (const [type, typeDelay] of Object.entries(typeDelays)) {
        if (element.classList.contains(type) || element.classList.contains(type.split('-')[0])) {
          delay = typeDelay;
          break;
        }
      }
      
      // Add staggered delay based on index
      delay += (index % 3) * 50;
      
      // Set initial styles
      element.style.visibility = 'visible';
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = `opacity 0.6s ${delay}ms ease-out, transform 0.6s ${delay}ms ease-out`;
      element.dataset.initialized = 'true';
    });
  }

  // Initialize elements when page loads
  window.addEventListener('load', () => {
    initializeElements();
    handleScrollAnimations();
    
    // Force show all sections after a short delay
    setTimeout(() => {
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        section.style.visibility = 'visible';
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      });
    }, 500);
  });
  
  // Run on scroll with debounce
  let isScrolling;
  window.addEventListener('scroll', () => {
    window.clearTimeout(isScrolling);
    isScrolling = setTimeout(() => {
      handleScrollAnimations();
    }, 66); // ~15fps
  });
  
  // Also run on window resize
  window.addEventListener('resize', handleScrollAnimations);
  
  // Initial check
  handleScrollAnimations();
});
