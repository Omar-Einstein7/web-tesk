// script.js - Testimonial Interactivity
document.addEventListener('DOMContentLoaded', () => {
    const testimonialContent = document.querySelector('.testimonial-content');
    const testimonialImage = document.querySelector('.testimonial-image-wrapper');

    // Simple fade-in animation on load
    if (testimonialContent && testimonialImage) {
        testimonialContent.style.opacity = '0';
        testimonialContent.style.transform = 'translateY(20px)';
        testimonialContent.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';

        testimonialImage.style.opacity = '0';
        testimonialImage.style.transform = 'scale(0.95)';
        testimonialImage.style.transition = 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s';

        setTimeout(() => {
            testimonialContent.style.opacity = '1';
            testimonialContent.style.transform = 'translateY(0)';
            
            testimonialImage.style.opacity = '1';
            testimonialImage.style.transform = 'scale(1)';
        }, 100);
    }

    console.log('Testimonial section initialized successfully.');
});
