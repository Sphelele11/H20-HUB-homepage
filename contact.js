// Handle form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // In a real app, you'd send the form data to a server here
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset the form
    this.reset();
});