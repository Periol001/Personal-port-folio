document.addEventListener('DOMContentLoaded', function() {
    // Get the modal elements
    const modal = document.getElementById('cvModal');
    const previewBtn = document.getElementById('previewCvBtn');
    const closeModalBtns = document.querySelectorAll('.close-modal, .close-modal-btn');
    
    // Open modal when Preview CV button is clicked
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
        });
    }
    
    // Close modal when X or Close button is clicked
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Re-enable scrolling
        });
    });
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
});
