// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

// Toggle mobile menu function
function toggleMenu(e) {
  if (e) e.stopPropagation();
  hamburger?.classList.toggle('active');
  navLinks?.classList.toggle('active');
  document.body.classList.toggle('no-scroll');
}

// Initialize mobile menu
function initMobileMenu() {
  if (!hamburger || !navLinks) return;

  // Toggle menu on hamburger click
  hamburger.addEventListener('click', toggleMenu);

  // Close menu when clicking on a nav link
  navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
      toggleMenu();
    }
  });
}

// Smooth scrolling for anchor links with offset
const scrollToSection = (targetId) => {
  const targetElement = document.querySelector(targetId);
  if (targetElement) {
    const headerOffset = 80;
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    // Close mobile menu if open
    if (navLinks?.classList.contains('active')) {
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('active');
      document.body.style.overflow = '';
    }

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
    
    // Update URL without page reload
    history.pushState(null, '', targetId);
  }
};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    e.preventDefault();
    scrollToSection(targetId);
  });
});

// Add active class to current section in navigation
const sections = document.querySelectorAll('section[id]');

const updateActiveNav = () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinksItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
};

// Enhanced scroll animations
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .about, .skills, .projects, .contact, .project-card');
  const contactContainer = document.querySelector('.contact-container');
  
  // Animate elements on scroll
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('visible');
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
  
  // Animate contact container
  if (contactContainer) {
    const contactSection = document.querySelector('.contact');
    if (contactSection) {
      const sectionTop = contactSection.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (sectionTop < windowHeight - 100) {
        contactContainer.classList.add('visible');
      }
    }
  }
};

// Form validation and submission
const initForm = () => {
  if (!contactForm) return;
  
  // Form state
  const formState = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  
  // Validate email format
  const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };
  
  // Show error message
  const showError = (field, message) => {
    const formGroup = document.querySelector(`#${field}`)?.closest('.form-group');
    const errorElement = document.getElementById(`${field}Error`);
    
    if (formGroup && errorElement) {
      formGroup.classList.add('error');
      errorElement.textContent = message;
      errorElement.style.opacity = '1';
      errorElement.style.transform = 'translateY(0)';
      
      // Auto-hide error after 5 seconds
      setTimeout(() => {
        errorElement.style.opacity = '0';
        errorElement.style.transform = 'translateY(-5px)';
        setTimeout(() => {
          formGroup.classList.remove('error');
        }, 300);
      }, 5000);
    }
  };
  
  // Validate form
  const validateForm = () => {
    let isValid = true;
    
    // Reset all error states
    document.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('error');
    });
    
    // Validate name
    if (!formState.name.trim()) {
      showError('name', 'Name is required');
      isValid = false;
    }
    
    // Validate email
    if (!formState.email.trim()) {
      showError('email', 'Email is required');
      isValid = false;
    } else if (!isValidEmail(formState.email)) {
      showError('email', 'Please enter a valid email address');
      isValid = false;
    }
    
    // Validate subject
    if (!formState.subject.trim()) {
      showError('subject', 'Subject is required');
      isValid = false;
    }
    
    // Validate message
    if (!formState.message.trim()) {
      showError('message', 'Message is required');
      isValid = false;
    } else if (formState.message.trim().length < 10) {
      showError('message', 'Message should be at least 10 characters long');
      isValid = false;
    }
    
    return isValid;
  };
  
  // Update form state on input
  contactForm.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', (e) => {
      formState[e.target.name] = e.target.value;
      
      // Clear error state when user starts typing
      if (e.target.value.trim()) {
        const formGroup = e.target.closest('.form-group');
        if (formGroup) {
          formGroup.classList.remove('error');
        }
      }
    });
  });
  
  // Form submission
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Update form state with current values
    Object.keys(formState).forEach(key => {
      formState[key] = contactForm.elements[key]?.value || '';
    });
    
    // Validate form
    if (!validateForm()) return;
    
    // Show loading state
    contactForm.classList.add('form-loading');
    
    try {
      // Simulate form submission (replace with actual fetch/axios call)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message
      const successMessage = document.getElementById('formSuccess');
      if (successMessage) {
        successMessage.classList.add('visible');
        
        // Reset form after success
        contactForm.reset();
        Object.keys(formState).forEach(key => {
          formState[key] = '';
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          successMessage.classList.remove('visible');
        }, 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showError('message', 'Failed to send message. Please try again later.');
    } finally {
      // Reset loading state
      contactForm.classList.remove('form-loading');
    }
  });
};

// Initialize
function init() {
  // Initialize mobile menu
  initMobileMenu();
  
  // Initial active nav update
  updateActiveNav();
  
  // Initial animation check
  animateOnScroll();
  // Initialize contact form
  initForm();
  
  // Add loaded class to body after a short delay
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
};


// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize hamburger menu
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }
  
  // Initial active nav update
  updateActiveNav();
  
  // Initial animation check
  animateOnScroll();
  
  // Initialize contact form
  initForm();
  
  // Add loaded class to body after a short delay
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});

window.addEventListener('scroll', () => {
  updateActiveNav();
  animateOnScroll();
});

// Handle page load with hash in URL
window.addEventListener('load', () => {
  if (window.location.hash) {
    setTimeout(() => {
      scrollToSection(window.location.hash);
    }, 100);
  }
});