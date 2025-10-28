// Handle form submission
document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const cellphone = document.getElementById('cellphone').value.trim();

    // Simple validation
    if (!firstName || !lastName || !email || !cellphone) {
        alert("Please fill in all required fields.");
        return;
    }

    // In real app, send data to server
    alert(`Thank you, ${firstName}! Your order is being processed.`);

    // Optionally reset form
    this.reset();
});