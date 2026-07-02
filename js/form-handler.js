document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Show loading state
        submitBtn.classList.add('sending');
        submitBtn.disabled = true;
        
        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Success
                formStatus.textContent = 'Thank you for your message! I will get back to you soon.';
                formStatus.className = 'form-status success';
                form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            // Error
            formStatus.textContent = 'Oops! There was a problem sending your message. Please try again later or email me directly at contehpaul4@gmail.com';
            formStatus.className = 'form-status error';
            console.error('Error:', error);
        } finally {
            // Reset button state
            submitBtn.classList.remove('sending');
            submitBtn.disabled = false;
            
            // Scroll to show the status message
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
});
