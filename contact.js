document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMessage = document.getElementById('successMessage');
  
  // Form validation
  function validateForm() {
    let isValid = true;
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    // Reset previous errors
    document.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('error');
      const errorSpan = group.querySelector('.error-message');
      if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.style.opacity = '0';
        errorSpan.style.transform = 'translateY(-10px)';
      }
    });
    
    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      showError(email, 'Email is required');
      isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      showError(email, 'Please enter a valid email');
      isValid = false;
    }
    
    // Validate Message
    if (!message.value.trim()) {
      showError(message, 'Message is required');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, 'Message must be at least 10 characters');
      isValid = false;
    }
    
    return isValid;
  }
  
  // Show error message
  function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorSpan = formGroup.querySelector('.error-message');
    if (errorSpan) {
      errorSpan.textContent = message;
      errorSpan.style.opacity = '1';
      errorSpan.style.transform = 'translateY(0)';
    }
    
    // Focus the first invalid field
    input.focus();
  }
  
  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) return;
    
    // Show loading state
    submitBtn.classList.add('loading');
    
    try {
      // Submit the form to Formspree
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        // Show success message
        successMessage.style.display = 'flex';
        successMessage.style.opacity = '1';
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          successMessage.style.opacity = '0';
          setTimeout(() => {
            successMessage.style.display = 'none';
          }, 300);
        }, 5000);
      } else {
        throw new Error('Form submission failed');
      }
      
    } catch (error) {
      console.error('Error submitting form:', error);
      // Show error message
      alert('There was an error sending your message. Please try again later.');
    } finally {
      // Reset loading state
      submitBtn.classList.remove('form-loading');
    }
  }
  
  // Add event listeners
  if (contactForm) {
    contactForm.addEventListener('submit', handleSubmit);
    
    // Real-time validation on input
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        if (this.value.trim()) {
          this.closest('.form-group').classList.remove('error');
          const errorSpan = this.closest('.form-group').querySelector('.error-message');
          if (errorSpan) errorSpan.style.opacity = '0';
        }
      });
    });
  }
  
  // Animate contact container on scroll
  const contactSection = document.querySelector('.contact');
  const contactContainer = document.querySelector('.contact-container');
  
  function checkScroll() {
    if (!contactContainer) return;
    
    const sectionTop = contactSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (sectionTop < windowHeight - 100) {
      contactContainer.classList.add('visible');
      window.removeEventListener('scroll', checkScroll);
    }
  }
  
  // Initial check in case the section is already in view
  checkScroll();
  window.addEventListener('scroll', checkScroll);
});
